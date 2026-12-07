import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, HardHat } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { approveWorkerSignoff, readWorkerSignoff } from "@/hooks/tto/use-worker-signoff";
import type { WorkerSignoffView } from "@/lib/tto/worker-signoff";

const invalidStates: Record<string, string> = {
  expired: "This link has expired. Ask your agency for a new one.",
  revoked: "This link was replaced. Use the latest email from your agency.",
  stale: "Your hours have changed. Ask your agency for a new sign-off link.",
  unavailable: "This ticket is no longer awaiting worker sign-off.",
};
const time = (value: string) => new Date(value).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export default function WorkerSignoff() {
  const location = useLocation(); const { user, roles, loading, signOut } = useAuth(); const qc = useQueryClient();
  const token = location.hash.slice(1);
  const [view, setView] = useState<WorkerSignoffView | null>(null);
  const [error, setError] = useState(""); const [confirmed, setConfirmed] = useState(false); const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  const validToken = /^[A-Za-z0-9_-]{43}$/.test(token);
  const isWorker = roles.includes("worker_user");

  useEffect(() => {
    setView(null); setError(""); setConfirmed(false);
    if (loading || !user || !isWorker || !validToken) return;
    let current = true;
    readWorkerSignoff(token).then(value => { if (current) setView(value); }).catch(err => { if (current) setError(err instanceof Error ? err.message : "Could not open sign-off"); });
    return () => { current = false; };
  }, [token, user?.id, isWorker, loading, validToken, retry]);

  const approve = async () => {
    if (!confirmed || busy) return;
    setBusy(true); setError("");
    try {
      setView(await approveWorkerSignoff(token));
      void qc.invalidateQueries({ queryKey: ["tto-tickets"] });
      void qc.invalidateQueries({ queryKey: ["tto-contracted-tickets"] });
    } catch (err) { setError(err instanceof Error ? err.message : "Could not approve your time"); }
    finally { setBusy(false); }
  };

  return <main className="min-h-screen bg-background px-4 py-8 sm:py-12"><div className="mx-auto max-w-md space-y-6">
    <header className="flex items-center gap-3 border-b pb-4"><HardHat className="h-7 w-7 text-primary" /><div><p className="text-sm font-semibold">Temp Tic · Worker</p><h1 className="text-xl font-semibold">Time sign-off</h1></div></header>
    {!validToken ? <p role="alert" className="text-destructive">This sign-off link is incomplete. Open the link in your agency’s email.</p> : loading ? <p role="status" className="text-muted-foreground">Loading…</p> : !user ? <><p className="text-sm">Sign in to your worker account to review your time.</p><Button asChild className="w-full"><Link to="/worker/login" state={{ returnTo: `${location.pathname}${location.hash}` }}>Worker sign in</Link></Button></> : !isWorker ? <><p role="alert" className="text-sm text-destructive">This link is only for the assigned worker’s account.</p><Button variant="outline" onClick={() => void signOut()}>Sign out</Button></> : <>
      <p className="break-all text-xs text-muted-foreground">{user.email}</p>
      {!view && !error && <p role="status" className="text-muted-foreground">Loading your time…</p>}
      {view?.state === "used" && view.worker_signoff_status === "approved" && <div role="status" className="space-y-2 border-y py-6"><CheckCircle2 className="h-8 w-8 text-primary" /><h2 className="font-semibold">Worker approved</h2><p className="text-sm text-muted-foreground">Your hours confirmation is recorded. Supervisor approval remains separate.</p>{view.worker_signed_at && <p className="text-xs text-muted-foreground">{time(view.worker_signed_at)}</p>}</div>}
      {view && invalidStates[view.state] && <p role="alert" className="text-sm text-destructive">{invalidStates[view.state]}</p>}
      {view?.ticket && <section className="space-y-4"><h2 className="font-semibold">{view.ticket.work_date}</h2><dl className="grid grid-cols-2 gap-4 border-y py-4 text-sm"><div><dt className="text-muted-foreground">Start</dt><dd>{time(view.ticket.actual_start)}</dd></div><div><dt className="text-muted-foreground">End</dt><dd>{time(view.ticket.actual_end)}</dd></div><div><dt className="text-muted-foreground">Regular</dt><dd>{view.ticket.regular_hours} hours</dd></div><div><dt className="text-muted-foreground">Overtime</dt><dd>{view.ticket.overtime_hours} hours</dd></div><div><dt className="text-muted-foreground">Double time</dt><dd>{view.ticket.double_time_hours} hours</dd></div><div><dt className="text-muted-foreground">Break</dt><dd>{view.ticket.break_minutes ?? 0} minutes</dd></div></dl></section>}
      {view?.state === "active" && <div className="space-y-4"><div className="flex items-start gap-3"><Checkbox id="confirm-worker-hours" checked={confirmed} onCheckedChange={value => setConfirmed(value === true)} /><Label htmlFor="confirm-worker-hours" className="text-sm leading-5">I confirm these are my hours worked.</Label></div><Button className="h-12 w-full" disabled={!confirmed || busy} onClick={() => void approve()}>{busy ? "Recording…" : "Approve my time"}</Button></div>}
      {error && <div className="space-y-3"><p role="alert" className="text-sm text-destructive">{error}</p><div className="flex flex-wrap gap-2"><Button variant="outline" disabled={busy} onClick={() => setRetry(value => value + 1)}>Try again</Button><Button variant="ghost" onClick={() => void signOut()}>Use another worker account</Button></div></div>}
      <Button asChild variant="ghost"><Link to="/worker/time-tickets">My time tickets</Link></Button>
    </>}
  </div></main>;
}