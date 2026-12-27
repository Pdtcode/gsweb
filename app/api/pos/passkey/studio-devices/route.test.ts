import { beforeEach, describe, expect, it, vi } from "vitest";

const claim = vi.fn();
const inviteLink = vi.fn();
const listDevices = vi.fn();
const removeDevice = vi.fn();
const settings = vi.fn();

vi.mock("@/lib/studio-request", () => ({ claimStudioRequest: (...args: unknown[]) => claim(...args) }));
vi.mock("@/lib/pos/sanity-writer", () => ({ posSanityWriter: {} }));
vi.mock("@/lib/prismaClient", () => ({ prismaWrite: {} }));
vi.mock("@/lib/pos/passkey-http", () => ({ inviteLink: (...args: unknown[]) => inviteLink(...args) }));
vi.mock("@/lib/pos/passkeys", () => ({
  listDevices: (...args: unknown[]) => listDevices(...args),
  removeDevice: (...args: unknown[]) => removeDevice(...args),
}));
vi.mock("@/lib/pos/settings", () => ({ getPosSettings: () => settings() }));
vi.mock("@/lib/pos/log", () => ({ posLog: () => {} }));

const route = await import("./route");

const post = (body: unknown) =>
  route.POST(
    new Request("https://x.test/api/pos/passkey/studio-devices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

const people = { ownerName: "Peter", staff: [{ key: "a1", name: "Sam", active: true }] };

beforeEach(() => {
  claim.mockReset().mockResolvedValue({ ok: true });
  inviteLink.mockReset().mockResolvedValue({ url: "https://gsdesignresearch.com/pos/setup#c", qr: "data:x", expiresAt: new Date() });
  listDevices.mockReset().mockResolvedValue([{ person: { key: "owner" }, active: true, devices: [] }]);
  removeDevice.mockReset().mockResolvedValue(undefined);
  settings.mockReset().mockResolvedValue({ enabled: true, people });
});

describe("POS devices from the Studio", () => {
  it("does nothing without a one-time Studio request made under the editor's login", async () => {
    claim.mockResolvedValue({ ok: false, status: 403, error: "not found" });

    for (const body of [{ action: "list" }, { action: "remove", passkeyId: "p1" }, { action: "invite", personKey: "owner" }]) {
      expect((await post({ requestId: "posDevicesRequests.nope", ...body })).status).toBe(403);
    }
    expect(claim).toHaveBeenCalledWith(expect.anything(), "posDevicesRequests.nope", { type: "posDevicesRequest" });
    expect(listDevices).not.toHaveBeenCalled();
    expect(removeDevice).not.toHaveBeenCalled();
    expect(inviteLink).not.toHaveBeenCalled();
  });

  it("lists everyone's devices, never cached", async () => {
    const res = await post({ requestId: "posDevicesRequests.abc", action: "list" });

    expect(res.status).toBe(200);
    expect((await res.json()).people).toHaveLength(1);
    expect(listDevices).toHaveBeenCalledWith(expect.anything(), people);
    expect(res.headers.get("Cache-Control")).toContain("no-store");
  });

  it("removes a device, noting it was done from the Studio", async () => {
    const res = await post({ requestId: "posDevicesRequests.abc", action: "remove", passkeyId: "p1" });

    expect(res.status).toBe(200);
    expect(removeDevice).toHaveBeenCalledWith(expect.anything(), "p1", "Studio", expect.any(Date));
  });

  it("invites a phone for the owner or a staff member who is switched on, and nobody else", async () => {
    const res = await post({ requestId: "posDevicesRequests.abc", action: "invite", personKey: "staff-a1" });

    expect(res.status).toBe(200);
    expect(inviteLink).toHaveBeenCalledWith("https://gsdesignresearch.com", expect.objectContaining({ key: "staff-a1" }), "Studio");

    inviteLink.mockClear();
    expect((await post({ requestId: "posDevicesRequests.abc", action: "invite", personKey: "staff-zz" })).status).toBe(400);
    expect(inviteLink).not.toHaveBeenCalled();
  });

  it("refuses an unknown action", async () => {
    expect((await post({ requestId: "posDevicesRequests.abc", action: "explode" })).status).toBe(400);
  });
});
