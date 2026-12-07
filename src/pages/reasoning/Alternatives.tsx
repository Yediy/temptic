import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  CapabilityState, ConfidenceMeter, ListControls, MetadataBlock, Pager, Panel, RecordTable, usePagedRows,
} from "@/components/reasoning/ReasonBits";
import {
  useReasoningAction, useReasoningList, useReasoningPermissions, useReasoningSettings, useRowFilter,
} from "@/hooks/reasoning/use-reasoning";
import { str } from "@/lib/reasoning/platform";

export default function Alternatives() {
  const [settings] = useReasoningSettings();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const perms = useReasoningPermissions();

  const simulate = useReasoningAction("reasoning.alternative.simulate");
  const toDecision = useReasoningAction("reasoning.alternative.to_decision");
  const reasonMore = useReasoningAction("reasoning.alternative.reason_further");

  const list = useReasoningList("reasoning.alternatives.list", {}, { refetchInterval: settings.refreshMs });
  const filtered = useRowFilter(list.rows, query);
  const { paged, page, setPage } = usePagedRows(filtered, settings.pageSize);
  const detail = filtered.find((r) => str(r.id ?? r.alternative_id) === open);

  const sims = useQuery({
    queryKey: ["woic-reasoning", "simulations", open],
    enabled: !!open,
    queryFn: async () => {
      const { data, error } = await supabase.from("woic_reasoning_simulations" as never).select("id,status,result,error,created_at").eq("item_id", open!).order("created_at", { ascending: false }).limit(10);
      if (error) throw error; return (data ?? []) as Array<{ id: string; status: string; result: Record<string, unknown> | null; error: string | null; created_at: string }>;
    },
  });
  const decision = useQuery({
    queryKey: ["woic-reasoning", "decision", open],
    enabled: !!open,
    queryFn: async () => {
      const { data, error } = await supabase.from("woic_decisions").select("id,outcome,approver_id,created_at").eq("kind", "reasoning_alternative").eq("source->>item_id", open!).maybeSingle();
      if (error) throw error; return data;
    },
  });
  const run = (m: ReturnType<typeof useReasoningAction>, title: string) =>
    m.mutate({ alternative_id: open }, {
      onSuccess: (data) => toast({ title, description: str(data.message, "The result has been recorded.") }),
      onError: (e) => toast({ title: "Request failed", description: String(e), variant: "destructive" }),
    });

  return (
    <div className="space-y-4">
      <Panel title="Alternatives" description="Alternative explanations and recommendations WOIC considered, and why they were not selected.">
        <CapabilityState status={list.status} message={list.message} label="alternatives">
          <ListControls query={query} onQuery={setQuery} count={filtered.length} placeholder="Filter alternatives…" />
          <RecordTable
            rows={paged}
            empty="The Reasoning API returned no alternatives."
            columns={[
              { key: "alternative", label: "Alternative", render: (r) => (
                <button type="button" className="text-left text-primary hover:underline" onClick={() => setOpen(str(r.id ?? r.alternative_id))}>
                  {str(r.alternative ?? r.option ?? r.statement ?? r.explanation ?? r.id, "—")}
                </button>
              ) },
              { key: "selected", label: "Selected", render: (r) => (
                r.selected == null ? <span className="text-muted-foreground">—</span>
                  : <span className={r.selected ? "text-emerald-400" : "text-muted-foreground"}>{r.selected ? "SELECTED" : "NOT SELECTED"}</span>
              ) },
              { key: "confidence", label: "Confidence", render: (r) => <ConfidenceMeter value={r.confidence} /> },
              { key: "rejection_reason", label: "Why not selected" },
              { key: "risk", label: "Risk" },
            ]}
          />
          <Pager page={page} pageSize={settings.pageSize} total={filtered.length} onPage={setPage} />
        </CapabilityState>
      </Panel>

      {open && detail && (
        <Panel
          title="Alternative"
          description={str(detail.alternative ?? detail.option, "")}
          actions={
            <div className="flex flex-wrap items-center gap-2">
              {perms.canHandoff && (
                <>
                  <Button size="sm" variant="outline" disabled={simulate.isPending} onClick={() => run(simulate, "Sent to simulation")}>Send to simulation</Button>
                  <Button size="sm" variant="outline" disabled={toDecision.isPending} onClick={() => run(toDecision, "Sent to decision console")}>Send to decisions</Button>
                  <Button size="sm" variant="outline" disabled={reasonMore.isPending} onClick={() => run(reasonMore, "Further reasoning requested")}>Reason further</Button>
                </>
              )}
              <button type="button" className="text-xs text-muted-foreground hover:underline" onClick={() => setOpen(null)}>Close</button>
            </div>
          }
        >
          <div className="mb-3 rounded border p-2">
            <div className="mb-1 flex items-center justify-between"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Simulation runs (hypothetical projections)</p><span className="text-xs text-muted-foreground">{decision.data ? `Decision queue: ${decision.data.outcome ?? "PENDING"} since ${new Date(decision.data.created_at).toLocaleDateString()}` : "Not in the decision queue"}</span></div>
            {sims.isLoading ? <p className="text-xs text-muted-foreground">Loading…</p> : !sims.data?.length ? <p className="text-xs text-muted-foreground">No simulations run yet.</p> : sims.data.map(s => (
              <div key={s.id} className="border-t py-2 text-xs first:border-t-0">
                <p className="font-mono text-muted-foreground">{new Date(s.created_at).toLocaleString()} · {s.status.toUpperCase()}{s.result?.verdict ? ` · ${String(s.result.verdict)}` : ""}</p>
                {s.error && <p className="text-destructive">{s.error}</p>}
                {s.result && <MetadataBlock value={{ scenario: s.result.scenario, projected_effects: s.result.projected_effects, risks: s.result.risks, information_needed: s.result.information_needed }} />}
              </div>))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded border p-2">
              <p className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Supporting evidence</p>
              <MetadataBlock value={detail.supporting_evidence} />
            </div>
            <div className="rounded border p-2">
              <p className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Why WOIC did not select it</p>
              <MetadataBlock value={detail.rejection_reason ?? detail.why_not_selected} />
            </div>
            <div className="rounded border p-2">
              <p className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Risk and trade-offs</p>
              <MetadataBlock value={detail.risk ?? detail.tradeoffs} />
            </div>
            <div className="rounded border p-2">
              <p className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Conditions that would make it preferable</p>
              <MetadataBlock value={detail.conditions ?? detail.when_preferable} />
            </div>
          </div>
        </Panel>
      )}
    </div>
  );
}
