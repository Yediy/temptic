CREATE OR REPLACE FUNCTION public.act_tto_supervisor_link(_token_hash text,_actor_id uuid,_action text,_comment text DEFAULT NULL,_ip text DEFAULT NULL,_user_agent text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE l public.tto_approval_links; t public.tto_time_tickets; s public.client_signers; v_state text; v_next public.tto_ticket_status; v_reason text; v_worker text; v_site text;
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
 v_state:=CASE WHEN l.used_at IS NOT NULL THEN 'used' WHEN l.revoked_at IS NOT NULL THEN 'revoked' WHEN l.expires_at<=now() THEN 'expired' ELSE 'active' END;
 IF _action='view' THEN
   INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,updated_value) VALUES(t.agency_id,t.id,_actor_id,'client','approval_link.viewed',jsonb_build_object('link_id',l.id,'state',v_state));
   IF v_state<>'active' THEN RETURN jsonb_build_object('state',v_state,'decision',CASE WHEN v_state='used' THEN l.decision END,'ticket',NULL); END IF;
   SELECT concat_ws(' ',w.first_name,w.last_name) INTO v_worker FROM public.workers w WHERE w.id=t.worker_id;
   SELECT cs.site_name INTO v_site FROM public.client_sites cs WHERE cs.id=t.site_id;
   RETURN jsonb_build_object('state',v_state,'decision',NULL,'ticket',jsonb_build_object('work_date',t.work_date,'actual_start',t.actual_start,'actual_end',t.actual_end,'regular_hours',t.regular_hours,'overtime_hours',t.overtime_hours,'double_time_hours',t.double_time_hours,'break_minutes',t.break_minutes,'worker_notes',t.worker_notes,'status',t.status,'worker_name',v_worker,'site_name',v_site));
 END IF;
 IF v_state<>'active' THEN RAISE EXCEPTION 'This link has %',CASE v_state WHEN 'used' THEN 'already been used' WHEN 'expired' THEN 'expired' ELSE 'been replaced by a newer one' END; END IF;
 IF t.status<>'submitted' THEN RAISE EXCEPTION 'This ticket is no longer awaiting approval'; END IF;
 v_reason:=nullif(btrim(left(coalesce(_comment,''),1000)),'');
 IF _action='reject' AND v_reason IS NULL THEN RAISE EXCEPTION 'A reason is required to reject'; END IF;
 IF _action='approve' AND (t.actual_start IS NULL OR t.actual_end IS NULL OR t.regular_hours+t.overtime_hours+t.double_time_hours<=0) THEN RAISE EXCEPTION 'This ticket has no recorded worked time to approve'; END IF;
 v_next:=CASE _action WHEN 'approve' THEN 'approved' ELSE 'rejected' END;
 UPDATE public.tto_approval_links x SET used_at=now(),decision=_action,decision_ip=left(_ip,100),decision_user_agent=left(_user_agent,500) WHERE x.id=l.id;
 UPDATE public.tto_approval_links x SET revoked_at=now() WHERE x.time_ticket_id=t.id AND x.used_at IS NULL AND x.revoked_at IS NULL;
 INSERT INTO public.tto_ticket_approvals(agency_id,time_ticket_id,approver_id,approver_kind,decision,comment,channel) VALUES(t.agency_id,t.id,_actor_id,'client',_action,v_reason,l.channel);
 UPDATE public.tto_time_tickets x SET status=v_next,approved_at=CASE WHEN _action='approve' THEN now() ELSE x.approved_at END,approved_by=CASE WHEN _action='approve' THEN _actor_id ELSE x.approved_by END WHERE x.id=t.id;
 INSERT INTO public.tto_audit_events(agency_id,time_ticket_id,actor_id,actor_kind,action,reason,updated_value) VALUES(t.agency_id,t.id,_actor_id,'client','ticket.'||_action,v_reason,jsonb_build_object('via','approval_link','link_id',l.id,'channel',l.channel,'status',v_next));
 INSERT INTO public.ttos_events(agency_id,module,name,actor_id,entity_type,entity_id,metadata) VALUES(t.agency_id,'time_ticket','time.ticket.'||_action,_actor_id,'tto_time_ticket',t.id,jsonb_build_object('via','approval_link','channel',l.channel));
 RETURN jsonb_build_object('ok',true,'status',v_next::text);
END $$;
REVOKE ALL ON FUNCTION public.act_tto_supervisor_link(text,uuid,text,text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.act_tto_supervisor_link(text,uuid,text,text,text,text) TO service_role;