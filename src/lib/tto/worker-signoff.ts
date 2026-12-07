export type { WorkerSignoffView } from "../../../supabase/functions/_shared/worker-signoff";

export function workerSignoffReturnPath(value: unknown): string {
  return typeof value === "string" && /^\/worker\/sign-off#[A-Za-z0-9_-]{43}$/.test(value) ? value : "/worker";
}

export function workerSignoffLabel(status: string | null | undefined) {
  if (status === "approved") return "Worker approved";
  if (status === "pending") return "Awaiting worker";
  if (status === "stale") return "Worker reapproval needed";
  return "Worker sign-off not requested";
}