import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSendWorkerSignoff } from "@/hooks/tto/use-worker-signoff";
import { workerSignoffLabel } from "@/lib/tto/worker-signoff";

export function WorkerSignoffControl({ ticketId, ticketStatus, status }: { ticketId: string; ticketStatus: string; status?: string | null }) {
  const send = useSendWorkerSignoff();
  return <div className="flex flex-wrap items-center gap-2">
    <Badge variant="outline">{workerSignoffLabel(status)}</Badge>
    {ticketStatus === "submitted" && status !== "approved" && <Button size="sm" variant="outline" disabled={send.isPending} onClick={async () => {
      try { await send.mutateAsync(ticketId); toast.success("Sign-off link emailed to the assigned worker"); }
      catch (error) { toast.error(error instanceof Error ? error.message : "Could not send worker link"); }
    }}><Mail className="mr-2 h-4 w-4" />{send.isPending ? "Sending…" : "Email worker link"}</Button>}
  </div>;
}