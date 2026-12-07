ALTER TABLE public.tto_time_tickets ADD COLUMN worker_signoff_status text NOT NULL DEFAULT 'not_requested', ADD COLUMN worker_signed_at timestamptz, ADD COLUMN worker_signed_by uuid;

CREATE TABLE public.tto_worker_signoff_links (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 agency_id uuid NOT NULL,
 time_ticket_id uuid NOT NULL REFERENCES public.tto_time_tickets(id),
 worker_id uuid NOT NULL,
 worker_user_id uuid NOT NULL,
 token_hash text NOT NULL UNIQUE,
 hours_snapshot jsonb NOT NULL,
 expires_at timestamptz NOT NULL,
 created_by uuid NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 used_at timestamptz,
 revoked_at timestamptz
);
GRANT ALL ON public.tto_worker_signoff_links TO service_role;
ALTER TABLE public.tto_worker_signoff_links ENABLE ROW LEVEL SECURITY;
CREATE INDEX tto_worker_signoff_ticket_idx ON public.tto_worker_signoff_links(time_ticket_id);

CREATE FUNCTION private.worker_signoff_snapshot(_ticket public.tto_time_tickets) RETURNS jsonb
LANGUAGE sql STABLE SET search_path=public,pg_temp AS $$
 SELECT jsonb_build_object('work_date',_ticket.work_date,'worker_id',_ticket.worker_id,'assignment_id',_ticket.assignment_id,'actual_start',_ticket.actual_start,'actual_end',_ticket.actual_end,'regular_hours',_ticket.regular_hours,'overtime_hours',_ticket.overtime_hours,'double_time_hours',_ticket.double_time_hours,'break_minutes',_ticket.break_minutes);
$$;
REVOKE ALL ON FUNCTION private.worker_signoff_snapshot(public.tto_time_tickets) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION private.worker_signoff_snapshot(public.tto_time_tickets) TO service_role;

CREATE FUNCTION private.guard_worker_signoff() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
BEGIN
 IF TG_OP='INSERT' THEN
   IF NEW.worker_signoff_status<>'not_requested' OR NEW.worker_signed_at IS NOT NULL OR NEW.worker_signed_by IS NOT NULL THEN RAISE EXCEPTION 'Worker sign-off must start unconfirmed'; END IF;
 ELSE
   IF ROW(NEW.worker_signoff_status,NEW.worker_signed_at,NEW.worker_signed_by) IS DISTINCT FROM ROW(OLD.worker_signoff_status,OLD.worker_signed_at,OLD.worker_signed_by) AND auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Worker sign-off changes require the secure service' USING ERRCODE='42501'; END IF;
   IF OLD.worker_signoff_status IN ('pending','approved') AND (private.worker_signoff_snapshot(NEW) IS DISTINCT FROM private.worker_signoff_snapshot(OLD) OR NEW.status IN ('rejected','corrected')) THEN
     NEW.worker_signoff_status:='stale'; NEW.worker_signed_at:=NULL; NEW.worker_signed_by:=NULL;
     UPDATE public.tto_worker_signoff_links SET revoked_at=now() WHERE time_ticket_id=OLD.id AND used_at IS NULL AND revoked_at IS NULL;
     INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action) VALUES(OLD.agency_id,OLD.id,auth.uid(),'system','worker_signoff.invalidated');
   END IF;
 END IF;
 IF NEW.worker_signoff_status NOT IN ('not_requested','pending','approved','stale') THEN RAISE EXCEPTION 'Invalid worker sign-off status'; END IF;
 IF (NEW.worker_signoff_status='approved') IS DISTINCT FROM (NEW.worker_signed_at IS NOT NULL AND NEW.worker_signed_by IS NOT NULL) THEN RAISE EXCEPTION 'Worker approval requires a recorded worker and time'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER guard_worker_signoff BEFORE INSERT OR UPDATE ON public.tto_time_tickets FOR EACH ROW EXECUTE FUNCTION private.guard_worker_signoff();
REVOKE ALL ON FUNCTION private.guard_worker_signoff() FROM PUBLIC,anon,authenticated;

CREATE FUNCTION private.guard_worker_signoff_link() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
BEGIN
 IF TG_OP='DELETE' THEN RAISE EXCEPTION 'Worker sign-off records cannot be deleted'; END IF;
 IF TG_OP='UPDATE' AND (OLD.used_at IS NOT NULL OR ROW(NEW.id,NEW.agency_id,NEW.time_ticket_id,NEW.worker_id,NEW.worker_user_id,NEW.token_hash,NEW.hours_snapshot,NEW.expires_at,NEW.created_by,NEW.created_at) IS DISTINCT FROM ROW(OLD.id,OLD.agency_id,OLD.time_ticket_id,OLD.worker_id,OLD.worker_user_id,OLD.token_hash,OLD.hours_snapshot,OLD.expires_at,OLD.created_by,OLD.created_at)) THEN RAISE EXCEPTION 'Worker sign-off identity and completed records are immutable'; END IF;
 IF TG_OP='INSERT' AND (NEW.token_hash !~ '^[a-f0-9]{64}$' OR NEW.expires_at<=now() OR NEW.expires_at>now()+interval '72 hours') THEN RAISE EXCEPTION 'Valid worker token and expiry required'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER guard_worker_signoff_link BEFORE INSERT OR UPDATE OR DELETE ON public.tto_worker_signoff_links FOR EACH ROW EXECUTE FUNCTION private.guard_worker_signoff_link();
REVOKE ALL ON FUNCTION private.guard_worker_signoff_link() FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.issue_tto_worker_signoff(_ticket_id uuid,_actor_id uuid,_token_hash text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE t public.tto_time_tickets; w public.workers; link_id uuid;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 SELECT * INTO t FROM public.tto_time_tickets WHERE id=_ticket_id FOR UPDATE;
 IF NOT FOUND OR NOT private.tto_contract_access(t.agency_id,ARRAY['agency_admin','agency_owner','dispatcher','scheduler','account_manager'],_actor_id) THEN
   RAISE EXCEPTION 'Ticket access denied' USING ERRCODE='42501';
 END IF;
 IF t.status<>'submitted' OR t.actual_start IS NULL OR t.actual_end IS NULL OR t.actual_end<=t.actual_start OR t.actual_end>now() OR t.worker_signoff_status='approved' THEN RAISE EXCEPTION 'Only submitted completed time awaiting worker sign-off can be sent'; END IF;
 SELECT * INTO w FROM public.workers WHERE id=t.worker_id AND agency_id=t.agency_id AND is_active;
 IF NOT FOUND OR w.user_id IS NULL OR w.email IS NULL OR w.email !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$' OR NOT private.has_role(w.user_id,'worker_user'::public.app_role) THEN RAISE EXCEPTION 'The assigned worker needs an active worker account and email'; END IF;
 UPDATE public.tto_worker_signoff_links SET revoked_at=now() WHERE time_ticket_id=t.id AND used_at IS NULL AND revoked_at IS NULL;
 INSERT INTO public.tto_worker_signoff_links(agency_id,time_ticket_id,worker_id,worker_user_id,token_hash,hours_snapshot,expires_at,created_by) VALUES(t.agency_id,t.id,w.id,w.user_id,_token_hash,private.worker_signoff_snapshot(t),now()+interval '72 hours',_actor_id) RETURNING id INTO link_id;
 UPDATE public.tto_time_tickets SET worker_signoff_status='pending',worker_signed_at=NULL,worker_signed_by=NULL WHERE id=t.id;
 INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'agency','worker_signoff.link_created',jsonb_build_object('link_id',link_id));
 RETURN jsonb_build_object('link_id',link_id,'email',w.email,'first_name',w.first_name,'work_date',t.work_date);
END $$;
REVOKE ALL ON FUNCTION public.issue_tto_worker_signoff(uuid,uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.issue_tto_worker_signoff(uuid,uuid,text) TO service_role;

CREATE FUNCTION public.act_tto_worker_signoff(_token_hash text,_actor_id uuid,_approve boolean DEFAULT false) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE l public.tto_worker_signoff_links; t public.tto_time_tickets; snapshot jsonb; state text;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE token_hash=_token_hash;
 IF NOT FOUND OR NOT private.has_role(_actor_id,'worker_user'::public.app_role) OR l.worker_user_id IS DISTINCT FROM _actor_id OR NOT EXISTS(SELECT 1 FROM public.workers w WHERE w.id=l.worker_id AND w.agency_id=l.agency_id AND w.user_id=_actor_id AND w.is_active) THEN RAISE EXCEPTION 'This link is only for the assigned worker' USING ERRCODE='42501'; END IF;
 SELECT * INTO t FROM public.tto_time_tickets WHERE id=l.time_ticket_id FOR UPDATE;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE id=l.id FOR UPDATE;
 IF t.agency_id IS DISTINCT FROM l.agency_id OR t.worker_id IS DISTINCT FROM l.worker_id THEN RAISE EXCEPTION 'Worker ticket access denied' USING ERRCODE='42501'; END IF;
 snapshot:=private.worker_signoff_snapshot(t);
 state:=CASE WHEN l.hours_snapshot IS DISTINCT FROM snapshot OR t.worker_signoff_status='stale' THEN 'stale' WHEN l.used_at IS NOT NULL THEN 'used' WHEN l.revoked_at IS NOT NULL THEN 'revoked' WHEN l.expires_at<=now() THEN 'expired' WHEN t.status<>'submitted' THEN 'unavailable' ELSE 'active' END;
 IF _approve AND state NOT IN ('active','used') THEN RAISE EXCEPTION 'This sign-off link is %; ask the agency for a new one',state; END IF;
 IF _approve AND state='active' THEN
   UPDATE public.tto_worker_signoff_links SET used_at=now() WHERE id=l.id;
   UPDATE public.tto_time_tickets SET worker_signoff_status='approved',worker_signed_at=now(),worker_signed_by=_actor_id WHERE id=t.id RETURNING * INTO t;
   INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'worker','worker_signoff.approved',jsonb_build_object('link_id',l.id,'worker_signoff_status','approved','ticket_status',t.status,'hours',snapshot));
   state:='used';
 ELSIF NOT _approve THEN
   INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'worker','worker_signoff.viewed',jsonb_build_object('link_id',l.id,'state',state));
 END IF;
 RETURN jsonb_build_object('state',state,'worker_signoff_status',t.worker_signoff_status,'worker_signed_at',t.worker_signed_at,'ticket_status',t.status,'ticket',CASE WHEN state IN ('active','used') THEN jsonb_build_object('work_date',t.work_date,'actual_start',t.actual_start,'actual_end',t.actual_end,'regular_hours',t.regular_hours,'overtime_hours',t.overtime_hours,'double_time_hours',t.double_time_hours,'break_minutes',t.break_minutes) ELSE NULL END);
END $$;
REVOKE ALL ON FUNCTION public.act_tto_worker_signoff(text,uuid,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.act_tto_worker_signoff(text,uuid,boolean) TO service_role;