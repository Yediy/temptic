const APPROVE_PATH = /^\/approve\/[A-Za-z0-9_-]{40,64}$/;

/** Where the client sign-in screen may send a supervisor back to: only their own approval link. */
export function supervisorLinkReturnPath(value: unknown): string | null {
  return typeof value === "string" && APPROVE_PATH.test(value) ? value : null;
}
