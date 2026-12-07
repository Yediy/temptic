import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useCreateContract, useCreateContractAssignment, useCreateContractTicket } from "./use-contract-workflow";

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ agencyId: "agency-fixture" }) }));

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}>{children}</QueryClientProvider>;
}

describe("contract rate inheritance requests", () => {
  beforeEach(() => rpc.mockReset().mockResolvedValue({ data: "created-id", error: null }));

  it("saves worker pay and client bill rates together in the contract", async () => {
    const { result } = renderHook(() => useCreateContract(), { wrapper });
    await act(async () => {
      await result.current.mutateAsync({ reference: "Rate fixture", client_id: "00000000-0000-4000-8000-000000000001", site_id: null, supervisor_id: "00000000-0000-4000-8000-000000000002", work_details: "Fixture work", pay_rate: "40", bill_rate: "60", currency: "USD", starts_on: "2026-12-01", ends_on: "2027-11-30" });
    });
    expect(rpc).toHaveBeenCalledWith("create_tto_contract", expect.objectContaining({ _pay_rate: 40, _bill_rate: 60, _currency: "USD", _agency_id: "agency-fixture" }));
  });

  it("links the selected worker to the contract rather than separate editable rates", async () => {
    const { result } = renderHook(() => useCreateContractAssignment(), { wrapper });
    await act(async () => {
      await result.current.mutateAsync({ contract_id: "contract-fixture", worker_id: "worker-fixture", starts_on: "2026-12-01", ends_on: "2027-11-30" });
    });
    expect(rpc).toHaveBeenCalledWith("create_tto_assignment", { _contract_id: "contract-fixture", _worker_id: "worker-fixture", _starts_on: "2026-12-01", _ends_on: "2027-11-30" });
  });

  it("lets the ticket RPC inherit both rates from the assignment without browser overrides", async () => {
    const { result } = renderHook(() => useCreateContractTicket(), { wrapper });
    await act(async () => {
      await result.current.mutateAsync({ assignment_id: "assignment-fixture", work_date: "2026-12-04", actual_start: "2026-12-04T13:00:00Z", actual_end: "2026-12-04T21:00:00Z" });
    });
    expect(rpc).toHaveBeenCalledWith("create_contracted_time_ticket", { _assignment_id: "assignment-fixture", _work_date: "2026-12-04", _actual_start: "2026-12-04T13:00:00Z", _actual_end: "2026-12-04T21:00:00Z" });
  });
});