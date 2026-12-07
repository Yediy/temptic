export const WORKER_TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

export async function hashWorkerToken(token: string) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function newWorkerToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export type WorkerSignoffView = {
  state: "active" | "used" | "expired" | "revoked" | "stale" | "unavailable";
  worker_signoff_status: string;
  worker_signed_at: string | null;
  ticket_status: string;
  ticket: {
    work_date: string;
    actual_start: string;
    actual_end: string;
    regular_hours: number;
    overtime_hours: number;
    double_time_hours: number;
    break_minutes: number | null;
  } | null;
};

/** Explicitly whitelist the response, even when a future RPC adds private fields. */
export function safeWorkerSignoffView(value: WorkerSignoffView): WorkerSignoffView {
  const t = value.ticket;
  return {
    state: value.state,
    worker_signoff_status: value.worker_signoff_status,
    worker_signed_at: value.worker_signed_at,
    ticket_status: value.ticket_status,
    ticket: t ? {
      work_date: t.work_date, actual_start: t.actual_start, actual_end: t.actual_end,
      regular_hours: Number(t.regular_hours), overtime_hours: Number(t.overtime_hours),
      double_time_hours: Number(t.double_time_hours), break_minutes: t.break_minutes == null ? null : Number(t.break_minutes),
    } : null,
  };
}