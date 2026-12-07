import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import type { WorkerSignoffView } from "@/lib/tto/worker-signoff";

async function invokeSignoff<T>(name: string, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke(name, { body });
  if (error) {
    let message = error.message;
    const response = (error as { context?: Response }).context;
    if (response) {
      try { const payload = await response.json(); message = payload.error ?? message; } catch { /* retain request error */ }
    }
    throw new Error(message);
  }
  return data as T;
}

export function readWorkerSignoff(token: string) {
  return invokeSignoff<WorkerSignoffView>("tto-worker-signoff", { token, action: "view" });
}

export function approveWorkerSignoff(token: string) {
  return invokeSignoff<WorkerSignoffView>("tto-worker-signoff", { token, action: "approve" });
}

export function useSendWorkerSignoff() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (ticketId: string) => invokeSignoff<{ ok: boolean }>("tto-send-worker-signoff", { time_ticket_id: ticketId, app_origin: window.location.origin }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["tto-tickets"] });
      void qc.invalidateQueries({ queryKey: ["tto-contracted-tickets"] });
    },
  });
}

export function useWorkerTimeTickets() {
  const { user } = useAuth();
  return useQuery({ queryKey: ["tto-tickets", "worker", user?.id], enabled: !!user, queryFn: async () => {
    if (!user) return [];
    const workers = await supabase.from("workers").select("id").eq("user_id", user.id);
    if (workers.error) throw workers.error;
    if (!workers.data.length) return [];
    const tickets = await supabase.from("tto_time_tickets")
      .select("id,work_date,actual_start,actual_end,status,worker_signoff_status,worker_signed_at,regular_hours,overtime_hours,double_time_hours")
      .in("worker_id", workers.data.map(worker => worker.id)).order("work_date", { ascending: false }).limit(200);
    if (tickets.error) throw tickets.error;
    return tickets.data;
  }, refetchInterval: 15000 });
}