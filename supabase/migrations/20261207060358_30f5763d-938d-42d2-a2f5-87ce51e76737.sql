CREATE OR REPLACE FUNCTION public.issue_tto_worker_signoff(_ticket_id uuid,_actor_id uuid,_token_hash text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE t public.tto_time_tickets; w public.workers; link_id uuid;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 SELECT * INTO t FROM public.tto_time_tickets WHERE id=_ticket_id FOR UPDATE;
 IF NOT FOUND OR NOT (private.has_role(_actor_id,'super_admin'::public.app_role) OR EXISTS(SELECT 1 FROM public.agency_members am WHERE am.agency_id=t.agency_id AND am.user_id=_actor_id AND am.is_active AND am.role::text=ANY(ARRAY['agency_admin','agency_owner','dispatcher','scheduler','account_manager']))) THEN RAISE EXCEPTION 'Ticket access denied' USING ERRCODE='42501'; END IF;
 IF t.status<>'submitted' OR t.actual_start IS NULL OR t.actual_end IS NULL OR t.actual_end<=t.actual_start OR t.actual_end>now() OR t.worker_signoff_status='approved' THEN RAISE EXCEPTION 'Only submitted completed time awaiting worker sign-off can be sent'; END IF;
 SELECT * INTO w FROM public.workers WHERE id=t.worker_id AND agency_id=t.agency_id AND is_active FOR SHARE;
 IF NOT FOUND OR w.user_id IS NULL OR w.email IS NULL OR w.email !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$' OR NOT private.has_role(w.user_id,'worker_user'::public.app_role) THEN RAISE EXCEPTION 'The assigned worker needs an active worker account and email'; END IF;
 UPDATE public.tto_worker_signoff_links SET revoked_at=now() WHERE time_ticket_id=t.id AND used_at IS NULL AND revoked_at IS NULL;
 INSERT INTO public.tto_worker_signoff_links(agency_id,time_ticket_id,worker_id,worker_user_id,token_hash,hours_snapshot,expires_at,created_by) VALUES(t.agency_id,t.id,w.id,w.user_id,_token_hash,private.worker_signoff_snapshot(t),now()+interval '72 hours',_actor_id) RETURNING id INTO link_id;
 UPDATE public.tto_time_tickets SET worker_signoff_status='pending',worker_signed_at=NULL,worker_signed_by=NULL WHERE id=t.id;
 INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'agency','worker_signoff.link_created',jsonb_build_object('link_id',link_id));
 RETURN jsonb_build_object('link_id',link_id,'worker_user_id',w.user_id,'email',w.email,'first_name',w.first_name,'work_date',t.work_date);
END $$;

CREATE FUNCTION public.finish_tto_worker_signoff_delivery(_link_id uuid,_actor_id uuid,_sent boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE l public.tto_worker_signoff_links;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE id=_link_id;
 IF NOT FOUND OR l.created_by IS DISTINCT FROM _actor_id THEN RAISE EXCEPTION 'Link access denied' USING ERRCODE='42501'; END IF;
 PERFORM 1 FROM public.tto_time_tickets WHERE id=l.time_ticket_id FOR UPDATE;
 SELECT * INTO l FROM public.tto_worker_signoff_links WHERE id=_link_id FOR UPDATE;
 IF NOT _sent AND l.used_at IS NULL THEN
   UPDATE public.tto_worker_signoff_links SET revoked_at=coalesce(revoked_at,now()) WHERE id=l.id;
   UPDATE public.tto_time_tickets SET worker_signoff_status='not_requested',worker_signed_at=NULL,worker_signed_by=NULL WHERE id=l.time_ticket_id AND worker_signoff_status='pending' AND NOT EXISTS(SELECT 1 FROM public.tto_worker_signoff_links WHERE time_ticket_id=l.time_ticket_id AND used_at IS NULL AND revoked_at IS NULL AND expires_at>now());
 END IF;
 INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(l.agency_id,l.time_ticket_id,_actor_id,'agency',CASE WHEN _sent THEN 'worker_signoff.link_sent' ELSE 'worker_signoff.delivery_failed' END,jsonb_build_object('link_id',l.id));
END $$;
REVOKE ALL ON FUNCTION public.finish_tto_worker_signoff_delivery(uuid,uuid,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.finish_tto_worker_signoff_delivery(uuid,uuid,boolean) TO service_role;