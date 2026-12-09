CREATE FUNCTION public.act_tto_supervisor_link(_token_hash text,_actor_id uuid,_action text,_comment text DEFAULT NULL,_ip text DEFAULT NULL,_user_agent text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE l public.tto_approval_links; t public.tto_time_tickets; s public.client_signers; state text; next_status public.tto_ticket_status; decision text; reason text; worker_name text; site_name text;
BEGIN
 IF auth.role() IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'Service access required' USING ERRCODE='42501'; END IF;
 IF _action NOT IN ('view','approve','reject') THEN RAISE EXCEPTION 'Invalid action'; END IF;
 SELECT * INTO l FROM public.tto_approval_links WHERE token_hash=_token_hash;
 IF NOT FOUND THEN RAISE EXCEPTION 'This link is only for the contract supervisor it was sent to' USING ERRCODE='42501'; END IF;
 SELECT * INTO s FROM public.client_signers WHERE id=l.signer_id AND is_active;
 IF NOT FOUND OR _actor_id IS NULL OR s.user_id IS DISTINCT FROM _actor_id OR NOT private.has_role(_actor_id,'client_user'::public.app_role) THEN RAISE EXCEPTION 'This link is only for the contract supervisor it was sent to' USING ERRCODE='42501'; END IF;
 SELECT * INTO t FROM public.tto_time_tickets WHERE id=l.time_ticket_id FOR UPDATE;
 SELECT * INTO l FROM public.tto_approval_links WHERE id=l.id FOR UPDATE;
 IF t.id IS NULL OR t.agency_id IS DISTINCT FROM l.agency_id OR NOT EXISTS(SELECT 1 FROM public.tto_ticket_terms tt WHERE tt.time_ticket_id=t.id AND tt.agency_id=t.agency_id AND tt.supervisor_id=l.signer_id) THEN RAISE EXCEPTION 'This link is only for the contract supervisor it was sent to' USING ERRCODE='42501'; END IF;
 state:=CASE WHEN l.used_at IS NOT NULL THEN 'used' WHEN l.revoked_at IS NOT NULL THEN 'revoked' WHEN l.expires_at<=now() THEN 'expired' ELSE 'active' END;
 IF _action='view' THEN
   INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'client','approval_link.viewed',jsonb_build_object('link_id',l.id,'state',state));
   IF state<>'active' THEN RETURN jsonb_build_object('state',state,'decision',CASE WHEN state='used' THEN l.decision END,'ticket',NULL); END IF;
   SELECT concat_ws(' ',first_name,last_name) INTO worker_name FROM public.workers WHERE id=t.worker_id;
   SELECT cs.site_name INTO site_name FROM public.client_sites cs WHERE cs.id=t.site_id;
   RETURN jsonb_build_object('state',state,'decision',NULL,'ticket',jsonb_build_object('work_date',t.work_date,'actual_start',t.actual_start,'actual_end',t.actual_end,'regular_hours',t.regular_hours,'overtime_hours',t.overtime_hours,'double_time_hours',t.double_time_hours,'break_minutes',t.break_minutes,'worker_notes',t.worker_notes,'status',t.status,'worker_name',worker_name,'site_name',site_name));
 END IF;
 IF state<>'active' THEN RAISE EXCEPTION 'This link has %',CASE state WHEN 'used' THEN 'already been used' WHEN 'expired' THEN 'expired' ELSE 'been replaced by a newer one' END; END IF;
 IF t.status<>'submitted' THEN RAISE EXCEPTION 'This ticket is no longer awaiting approval'; END IF;
 reason:=nullif(btrim(left(coalesce(_comment,''),1000)),'');
 IF _action='reject' AND reason IS NULL THEN RAISE EXCEPTION 'A reason is required to reject'; END IF;
 IF _action='approve' AND (t.actual_start IS NULL OR t.actual_end IS NULL OR t.regular_hours+t.overtime_hours+t.double_time_hours<=0) THEN RAISE EXCEPTION 'This ticket has no recorded worked time to approve'; END IF;
 decision:=_action; next_status:=CASE decision WHEN 'approve' THEN 'approved' ELSE 'rejected' END;
 UPDATE public.tto_approval_links SET used_at=now(),decision=decision,decision_ip=left(_ip,100),decision_user_agent=left(_user_agent,500) WHERE id=l.id;
 UPDATE public.tto_approval_links SET revoked_at=now() WHERE time_ticket_id=t.id AND used_at IS NULL AND revoked_at IS NULL;
 INSERT INTO public.tto_ticket_approvals(agency_id,time_ticket_id,approver_id,approver_kind,decision,comment,channel) VALUES(t.agency_id,t.id,_actor_id,'client',decision,reason,l.channel);
 UPDATE public.tto_time_tickets SET status=next_status,approved_at=CASE WHEN decision='approve' THEN now() ELSE approved_at END,approved_by=CASE WHEN decision='approve' THEN _actor_id ELSE approved_by END WHERE id=t.id;
 INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,reason,updated_value) VALUES(t.agency_id,t.id,_actor_id,'client','ticket.'||decision,reason,jsonb_build_object('via','approval_link','link_id',l.id,'channel',l.channel,'status',next_status));
 INSERT INTO public.ttos_events(agency_id,module,name,actor_id,entity_type,entity_id,metadata) VALUES(t.agency_id,'time_ticket','time.ticket.'||decision,_actor_id,'tto_time_ticket',t.id,jsonb_build_object('via','approval_link','channel',l.channel));
 RETURN jsonb_build_object('ok',true,'status',next_status::text);
END $$;
REVOKE ALL ON FUNCTION public.act_tto_supervisor_link(text,uuid,text,text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.act_tto_supervisor_link(text,uuid,text,text,text,text) TO service_role;