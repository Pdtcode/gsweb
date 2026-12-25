import { beforeEach, describe, expect, it, vi } from "vitest";

const claim = vi.fn();
const inviteLink = vi.fn();
const settings = vi.fn();

vi.mock("@/lib/studio-request", () => ({ claimStudioRequest: (...args: unknown[]) => claim(...args) }));
vi.mock("@/lib/pos/sanity-writer", () => ({ posSanityWriter: {} }));
vi.mock("@/lib/pos/passkey-http", () => ({ inviteLink: (...args: unknown[]) => inviteLink(...args) }));
vi.mock("@/lib/pos/settings", () => ({ getPosSettings: () => settings() }));
vi.mock("@/lib/pos/log", () => ({ posLog: () => {} }));

const route = await import("./route");

const post = (body: unknown) =>
  route.POST(
    new Request("https://x.test/api/pos/passkey/studio-invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  claim.mockReset();
  inviteLink.mockReset().mockResolvedValue({ url: "https://gsdesignresearch.com/pos/setup#code", qr: "data:x", expiresAt: new Date() });
  settings.mockReset().mockResolvedValue({ enabled: true, people: { ownerName: "Peter", staff: [] } });
});

describe("owner recovery from the Studio", () => {
  it("needs a one-time Studio request made under the editor's login, and makes no invite without one", async () => {
    claim.mockResolvedValue({ ok: false, status: 403, error: "not found" });

    const res = await post({ requestId: "posInviteRequests.nope-nope-nope-nope" });

    expect(res.status).toBe(403);
    expect(claim).toHaveBeenCalledWith(expect.anything(), "posInviteRequests.nope-nope-nope-nope", { type: "posInviteRequest" });
    expect(inviteLink).not.toHaveBeenCalled();
  });

  it("gives an owner setup link on the live site", async () => {
    claim.mockResolvedValue({ ok: true });

    const res = await post({ requestId: "posInviteRequests.abc" });

    expect(res.status).toBe(200);
    expect(inviteLink).toHaveBeenCalledWith("https://gsdesignresearch.com", expect.objectContaining({ key: "owner", role: "owner" }), null);
    expect((await res.json()).url).toContain("/pos/setup#");
    expect(res.headers.get("Cache-Control")).toContain("no-store");
  });

  it("refuses while the POS is switched off", async () => {
    claim.mockResolvedValue({ ok: true });
    settings.mockResolvedValue({ enabled: false, people: { ownerName: "Peter", staff: [] } });

    expect((await post({ requestId: "posInviteRequests.abc" })).status).toBe(403);
    expect(inviteLink).not.toHaveBeenCalled();
  });
});
