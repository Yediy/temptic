import { describe, expect, it } from "vitest";
import { supervisorLinkReturnPath } from "./supervisor-link";

describe("supervisor approval link return path", () => {
  it("returns a supervisor to their own approval link after sign-in", () => {
    const path = `/approve/${"a".repeat(43)}`;
    expect(supervisorLinkReturnPath(path)).toBe(path);
  });
  it("refuses other destinations", () => {
    expect(supervisorLinkReturnPath("https://example.invalid")).toBeNull();
    expect(supervisorLinkReturnPath(`//example.invalid/approve/${"a".repeat(43)}`)).toBeNull();
    expect(supervisorLinkReturnPath("/tto/approvals")).toBeNull();
    expect(supervisorLinkReturnPath("/approve/short")).toBeNull();
    expect(supervisorLinkReturnPath(undefined)).toBeNull();
  });
});
