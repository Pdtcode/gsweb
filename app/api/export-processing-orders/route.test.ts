import { existsSync } from "node:fs";
import path from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

const claim = vi.fn();
const fetchOrders = vi.fn();

vi.mock("@/lib/studio-request", () => ({ claimStudioRequest: (...args: unknown[]) => claim(...args) }));
vi.mock("@/lib/pos/sanity-writer", () => ({ posSanityWriter: { fetch: (...args: unknown[]) => fetchOrders(...args) } }));

const route = await import("./route");

const post = (body: unknown) =>
  route.POST(
    new Request("https://x.test/api/export-processing-orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }) as never
  );

const ORDER = {
  orderNumber: "GS-1",
  customerName: "Ann Lee",
  customerEmail: "ann@example.com",
  shippingAddress: "1 Main St",
  shippingCity: "Austin",
  shippingState: "TX",
  shippingZipCode: "78701",
  total: 45,
  createdAt: "2026-12-20T10:00:00Z",
  items: [{ name: "Tee", quantity: 1, price: 45 }],
};

beforeEach(() => {
  claim.mockReset();
  fetchOrders.mockReset();
});

describe("export-processing-orders", () => {
  it("has no GET: customer addresses are never served to a plain link", () => {
    expect((route as Record<string, unknown>).GET).toBeUndefined();
  });

  it("refuses without a valid Studio request and never reads orders", async () => {
    claim.mockResolvedValue({ ok: false, status: 403, error: "Export request not found" });
    const res = await post({ requestId: "exportRequests.nope" });
    expect(res.status).toBe(403);
    expect(await res.text()).not.toContain("ann@example.com");
    expect(fetchOrders).not.toHaveBeenCalled();
  });

  it("refuses a body that isn't JSON", async () => {
    claim.mockResolvedValue({ ok: false, status: 400, error: "Missing export request" });
    const res = await post("not json");
    expect(res.status).toBe(400);
    expect(fetchOrders).not.toHaveBeenCalled();
  });

  it("returns the CSV for a valid Studio request", async () => {
    claim.mockResolvedValue({ ok: true });
    fetchOrders.mockResolvedValue([ORDER]);
    const res = await post({ requestId: "exportRequests.0b9f6a52-6c1e-4a57-9d55-3f3b1c0e7a11" });
    expect(claim).toHaveBeenCalledWith(expect.anything(), "exportRequests.0b9f6a52-6c1e-4a57-9d55-3f3b1c0e7a11", { type: "exportRequest" });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/csv");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(await res.text()).toContain("ann@example.com");
  });

  it("says 404 when nothing is waiting to ship", async () => {
    claim.mockResolvedValue({ ok: true });
    fetchOrders.mockResolvedValue([]);
    expect((await post({ requestId: "exportRequests.0b9f6a52-6c1e-4a57-9d55-3f3b1c0e7a11" })).status).toBe(404);
  });
});

describe("old unauthenticated sync routes", () => {
  it.each(["sync-orders", "sync-from-sanity", "sync-single-order", "sync-inventory"])("%s is removed", (name) => {
    expect(existsSync(path.join(process.cwd(), "app/api", name, "route.ts"))).toBe(false);
  });
});
