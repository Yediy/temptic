-- Rollback-only: supervisor email approval link requires the linked supervisor's own account.
BEGIN;
DO $$
DECLARE
 actor uuid; worker uuid; sup_user uuid; other_user uuid; source public.tto_contracts;
 contract uuid; assignment uuid; ticket uuid; ticket2 uuid; result jsonb; denied boolean; n integer; st text;
BEGIN
 SELECT c.* INTO source FROM public.tto_contracts c JOIN public.client_signers s ON s.id=c.supervisor_id
 WHERE s.is_active AND s.user_id IS NOT NULL AND private.has_role(s.user_id,'client_user') LIMIT 1;
 IF source.id IS NULL THEN RAISE EXCEPTION 'A contract with an activated supervisor is needed for this rollback-only test'; END IF;
 SELECT user_id INTO sup_user FROM public.client_signers WHERE id=source.supervisor_id;
 SELECT user_id INTO actor FROM public.agency_members WHERE agency_id=source.agency_id AND is_active AND role::text IN ('agency_admin','agency_owner') LIMIT 1;
 SELECT id,user_id INTO worker,other_user FROM public.workers WHERE agency_id=source.agency_id AND is_active AND user_id IS NOT NULL LIMIT 1;
 PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',actor,'role','authenticated')::text,true);
 contract:=public.create_tto_contract(source.agency_id,'Rollback supervisor link fixture',source.client_id,source.site_id,source.supervisor_id,'Rollback-only approval check',40,60,'USD','2026-12-01','2027-11-30');
 assignment:=public.create_tto_assignment(contract,worker,'2026-12-01','2027-11-30');
 ticket:=public.create_contracted_time_ticket(assignment,'2026-12-02','2026-12-02T13:00:00Z','2026-12-02T21:00:00Z');
 ticket2:=public.create_contracted_time_ticket(assignment,'2026-12-03','2026-12-03T13:00:00Z','2026-12-03T21:00:00Z');

 -- Browser roles cannot call the RPC at all.
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('b',64),sup_user,'view'); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'Signed-in browsers must not call the link RPC directly'; END IF;
 IF has_function_privilege('authenticated','public.act_tto_supervisor_link(text,uuid,text,text,text,text)','EXECUTE') OR has_function_privilege('anon','public.act_tto_supervisor_link(text,uuid,text,text,text,text)','EXECUTE') THEN RAISE EXCEPTION 'Link RPC must be service-only'; END IF;

 PERFORM set_config('request.jwt.claims',jsonb_build_object('role','service_role')::text,true);
 UPDATE public.tto_time_tickets SET status='submitted',regular_hours=8 WHERE id IN (ticket,ticket2);
 INSERT INTO public.tto_approval_links(agency_id,time_ticket_id,signer_id,channel,recipient,token_hash,expires_at,created_by)
 VALUES(source.agency_id,ticket,source.supervisor_id,'email','rollback@example.invalid',repeat('b',64),now()+interval '72 hours',actor),
       (source.agency_id,ticket2,source.supervisor_id,'email','rollback@example.invalid',repeat('c',64),now()+interval '72 hours',actor),
       (source.agency_id,ticket2,source.supervisor_id,'email','rollback@example.invalid',repeat('d',64),now()-interval '1 minute',actor);

 -- Signed-out, another account and an unknown link are all refused.
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('b',64),NULL,'approve'); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'A signed-out visitor must not approve'; END IF;
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('b',64),other_user,'approve'); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'A forwarded link must not work for another account'; END IF;
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('b',64),actor,'view'); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'Agency staff must not read through the supervisor link'; END IF;
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('e',64),sup_user,'view'); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'An unknown link must be refused'; END IF;
 SELECT status::text INTO st FROM public.tto_time_tickets WHERE id=ticket;
 IF st<>'submitted' THEN RAISE EXCEPTION 'Refused attempts must not change the ticket'; END IF;

 -- The supervisor sees hours only, never rates.
 result:=public.act_tto_supervisor_link(repeat('b',64),sup_user,'view');
 IF result->>'state'<>'active' OR (result->'ticket'->>'regular_hours')::numeric<>8 THEN RAISE EXCEPTION 'Supervisor must see the submitted hours'; END IF;
 IF result::text ~* 'pay_rate|bill_rate' THEN RAISE EXCEPTION 'Link view must not expose rates'; END IF;

 -- Approve once: status, approver, approval record and audit are all saved.
 result:=public.act_tto_supervisor_link(repeat('b',64),sup_user,'approve',NULL,'203.0.113.5','rollback-test');
 IF result->>'status'<>'approved' THEN RAISE EXCEPTION 'Approval must return approved'; END IF;
 SELECT count(*) INTO n FROM public.tto_time_tickets WHERE id=ticket AND status='approved' AND approved_by=sup_user AND approved_at IS NOT NULL;
 IF n<>1 THEN RAISE EXCEPTION 'Ticket must be approved by the supervisor'; END IF;
 SELECT count(*) INTO n FROM public.tto_ticket_approvals WHERE time_ticket_id=ticket AND approver_id=sup_user AND approver_kind='client' AND decision='approve';
 IF n<>1 THEN RAISE EXCEPTION 'Exactly one approval record expected'; END IF;
 SELECT count(*) INTO n FROM public.tto_audit_events WHERE time_ticket_id=ticket AND actor_id=sup_user AND action='ticket.approve';
 IF n<>1 THEN RAISE EXCEPTION 'Approval audit entry expected'; END IF;
 SELECT count(*) INTO n FROM public.tto_approval_links WHERE token_hash=repeat('b',64) AND used_at IS NOT NULL AND decision='approve';
 IF n<>1 THEN RAISE EXCEPTION 'Link must be marked used'; END IF;

 -- Second click is refused and records nothing more; later view hides the ticket.
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('b',64),sup_user,'approve'); EXCEPTION WHEN OTHERS THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'A used link must not approve again'; END IF;
 SELECT count(*) INTO n FROM public.tto_ticket_approvals WHERE time_ticket_id=ticket;
 IF n<>1 THEN RAISE EXCEPTION 'Double click must record one approval'; END IF;
 result:=public.act_tto_supervisor_link(repeat('b',64),sup_user,'view');
 IF result->>'state'<>'used' OR result->'ticket'<>'null'::jsonb THEN RAISE EXCEPTION 'Used link must not show the ticket again'; END IF;

 -- Expired link refused; reject needs a reason, then sets rejected and revokes siblings.
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('d',64),sup_user,'approve'); EXCEPTION WHEN OTHERS THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'An expired link must not approve'; END IF;
 denied:=false; BEGIN PERFORM public.act_tto_supervisor_link(repeat('c',64),sup_user,'reject','  '); EXCEPTION WHEN OTHERS THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'Rejecting needs a reason'; END IF;
 result:=public.act_tto_supervisor_link(repeat('c',64),sup_user,'reject','Hours do not match the site log');
 SELECT count(*) INTO n FROM public.tto_time_tickets WHERE id=ticket2 AND status='rejected' AND approved_at IS NULL;
 IF result->>'status'<>'rejected' OR n<>1 THEN RAISE EXCEPTION 'Reject must set rejected without approving'; END IF;
 SELECT count(*) INTO n FROM public.tto_approval_links WHERE token_hash=repeat('d',64) AND revoked_at IS NOT NULL;
 IF n<>1 THEN RAISE EXCEPTION 'Other links for the ticket must be revoked'; END IF;
END $$;
SELECT 'supervisor link sign-in, ownership, one-use, expiry, privacy, status and audit checks passed' AS result;
ROLLBACK;
