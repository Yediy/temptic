import { describe, expect, it } from "vitest";
import { WORKER_TOKEN_RE, newWorkerToken, hashWorkerToken, safeWorkerSignoffView } from "../../../supabase/functions/_shared/worker-signoff";
import { workerSignoffReturnPath } from "./worker-signoff";

describe("worker sign-off secrets and privacy", () => {
  it("generates a different 32-byte link secret per ticket request", () => {
    const first = newWorkerToken(); const second = newWorkerToken();
    expect(WORKER_TOKEN_RE.test(first)).toBe(true);
    expect(WORKER_TOKEN_RE.test(second)).toBe(true);
    expect(first).not.toBe(second);
  });
  it("stores only a SHA-256 digest, not the link secret", async () => {
    expect(await hashWorkerToken("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });
  it("does not expose client billing, contract supervisors or internal notes", () => {
    const result = safeWorkerSignoffView({
      state: "active", worker_signoff_status: "pending", worker_signed_at: null, ticket_status: "submitted",
      ticket: { work_date: "2026-12-04", actual_start: "2026-12-04T13:00:00Z", actual_end: "2026-12-04T21:00:00Z", regular_hours: 8, overtime_hours: 0, double_time_hours: 0, break_minutes: 0, bill_rate: 60, supervisor_email: "private@example.invalid", supervisor_notes: "Private", client_name: "Private client" },
      token_hash: "private-hash",
    } as Parameters<typeof safeWorkerSignoffView>[0]);
    expect(result.ticket?.regular_hours).toBe(8);
    expect(result.ticket).not.toHaveProperty("bill_rate");
    expect(result.ticket).not.toHaveProperty("supervisor_email");
    expect(result.ticket).not.toHaveProperty("supervisor_notes");
    expect(result.ticket).not.toHaveProperty("client_name");
    expect(result).not.toHaveProperty("token_hash");
  });
  it("returns to the sign-off fragment after worker login", () => {
    const path = `/worker/sign-off#${"a".repeat(43)}`;
    expect(workerSignoffReturnPath(path)).toBe(path);
  });
  it("rejects external and unrelated login destinations", () => {
    expect(workerSignoffReturnPath("https://example.invalid")).toBe("/worker");
    expect(workerSignoffReturnPath("//example.invalid/worker/sign-off")).toBe("/worker");
    expect(workerSignoffReturnPath("/tto/approvals")).toBe("/worker");
  });
});