import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useTtoTickets, useTtoDecision, useTtoValidate } from "@/hooks/tto/use-tto";
import { useContractTickets } from "@/hooks/tto/use-contract-workflow";
import { toast } from "sonner";
import { TicketEvidencePanel } from "@/components/tto/TicketEvidencePanel";
import { supabase } from "@/integrations/supabase/client";
import { WorkerSignoffControl } from "@/components/tto/WorkerSignoffControl";

export default function SupervisorApprovalCenter() {
  const { data: queue, isLoading } = useTtoTickets({ status: "submitted" });
  const contracted = useContractTickets();
  const decide = useTtoDecision();
  const validate = useTtoValidate();
  const termsByTicket = new Map((contracted.data?.terms ?? []).map((terms) => [terms.time_ticket_id, terms]));
  const [comments, setComments] = useState<Record<string, string>>({});

  const runValidate = async () => {
    try { const r = await validate.mutateAsync({}); toast.success(`Validated ${r.scanned} tickets`); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
  };
  const act = async (id: string, decision: "approve"|"reject"|"correction") => {
    try { await decide.mutateAsync({ time_ticket_id: id, decision, comment: comments[id], approver_kind: "agency" }); toast.success(decision); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
  };

  const sendLink = async (id: string, channels: Array<"email" | "sms">) => {
    const { data, error } = await supabase.functions.invoke("tto-send-approval-link", { body: { time_ticket_id: id, channels, app_origin: window.location.origin } });
    if (error) {
      let msg = error.message;
      try { msg = (await (error as { context: Response }).context.json()).error ?? msg; } catch { /* ignore */ }
      return toast.error(msg);
    }
    const res = (data?.results ?? []) as Array<{ channel: string; recipient: string; ok: boolean; detail: string }>;
    const ok = res.filter((r) => r.ok).length;
    if (ok) toast.success(`Approval link sent to ${ok} recipient${ok > 1 ? "s" : ""}`);
    res.filter((r) => !r.ok).forEach((r) => toast.error(`${r.channel} to ${r.recipient}: ${r.detail}`));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Approval Queue ({queue?.length ?? 0})</h2>
        <Button size="sm" variant="outline" onClick={runValidate}>Run AI Validation</Button>
      </div>
      {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
      {!isLoading && queue?.length === 0 && <Card className="p-6 text-center text-sm text-muted-foreground">Nothing awaiting approval.</Card>}
      {contracted.error && <p role="alert" className="text-sm text-destructive">{contracted.error.message}</p>}
      {queue?.map((t) => {
        const terms = termsByTicket.get(t.id);
        return (
        <Card key={t.id} className="p-4 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-medium">{t.work_date}</div>
              <div className="text-xs text-muted-foreground">
                Reg {t.regular_hours}h · OT {t.overtime_hours}h · DT {t.double_time_hours}h
              </div>
              {t.anomalies?.length > 0 && (
                <div className="flex gap-1 mt-2 flex-wrap">
                  {t.anomalies.map((a) => <Badge key={a} variant="destructive" className="text-[10px]">{a}</Badge>)}
                </div>
              )}
            </div>
            <Badge>{t.status}</Badge>
          </div>
          {terms ? (
            <section aria-label="Frozen contract terms" className="space-y-1 border-y py-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{terms.contract_reference}</span>
                <Badge variant="outline">Terms locked</Badge>
              </div>
              <p>{terms.worker_name} · {terms.client_name}</p>
              <p className="font-mono text-xs">Agreed pay: {Number(terms.pay_rate).toFixed(2)} {terms.currency}/hour</p>
            </section>
          ) : (
            <p role="alert" className="border-y py-3 text-sm text-destructive">Contract terms are missing. This ticket cannot be approved.</p>
          )}
          <TicketEvidencePanel ticketId={t.id} mode="reviewer" />
          <WorkerSignoffControl ticketId={t.id} ticketStatus={t.status} status={t.worker_signoff_status} />
          <Textarea placeholder="Comment (optional)" rows={2} value={comments[t.id] ?? ""} onChange={(e) => setComments({ ...comments, [t.id]: e.target.value })} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" disabled={decide.isPending || !terms} onClick={() => act(t.id, "approve")}>Approve</Button>
            <Button size="sm" variant="outline" disabled={decide.isPending || !terms} onClick={() => act(t.id, "correction")}>Request Correction</Button>
            <Button size="sm" variant="destructive" disabled={decide.isPending || !terms} onClick={() => act(t.id, "reject")}>Reject</Button>
            <Button size="sm" variant="ghost" onClick={() => sendLink(t.id, ["email"])}>Email link</Button>
            <Button size="sm" variant="ghost" onClick={() => sendLink(t.id, ["sms"])}>Text link</Button>
          </div>
        </Card>
        );
      })}
    </div>
  );
}
