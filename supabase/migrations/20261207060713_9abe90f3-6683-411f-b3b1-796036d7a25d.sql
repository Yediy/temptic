CREATE FUNCTION private.worker_signoff_link_state(_link public.tto_worker_signoff_links,_ticket public.tto_time_tickets,_as_of timestamptz DEFAULT now()) RETURNS text LANGUAGE sql STABLE SET search_path=public,pg_temp AS $$
 SELECT CASE WHEN _link.hours_snapshot IS DISTINCT FROM private.worker_signoff_snapshot(_ticket) OR _ticket.worker_signoff_status='stale' THEN 'stale' WHEN _link.used_at IS NOT NULL THEN 'used' WHEN _link.revoked_at IS NOT NULL THEN 'revoked' WHEN _link.expires_at<=_as_of THEN 'expired' WHEN _ticket.status<>'submitted' THEN 'unavailable' ELSE 'active' END;
$$;
REVOKE ALL ON FUNCTION private.worker_signoff_link_state(public.tto_worker_signoff_links,public.tto_time_tickets,timestamptz) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION private.worker_signoff_link_state(public.tto_worker_signoff_links,public.tto_time_tickets,timestamptz) TO service_role;

CREATE OR REPLACE FUNCTION public.act_tto_worker_signoff(_token_hash text,_actor_id uuid,_approve boolean DEFAULT false) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE l public.tto_worker_signoff_links; t public.tto_time_tickets; w public.workers; snapshot jsonb; state text;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE token_hash=_token_hash;
 IF NOT FOUND OR NOT private.has_role(_actor_id,'worker_user'::public.app_role) OR l.worker_user_id IS DISTINCT FROM _actor_id THEN RAISE EXCEPTION 'This link is only for the assigned worker' USING ERRCODE='42501'; END IF;
 SELECT * INTO t FROM public.tto_time_tickets WHERE id=l.time_ticket_id FOR UPDATE;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE id=l.id FOR UPDATE;
 SELECT * INTO w FROM public.workers WHERE id=l.worker_id AND agency_id=l.agency_id AND user_id=_actor_id AND is_active FOR SHARE;
 IF NOT FOUND OR t.agency_id IS DISTINCT FROM l.agency_id OR t.worker_id IS DISTINCT FROM l.worker_id THEN RAISE EXCEPTION 'Worker ticket access denied' USING ERRCODE='42501'; END IF;
 snapshot:=private.worker_signoff_snapshot(t);
 state:=private.worker_signoff_link_state(l,t);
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