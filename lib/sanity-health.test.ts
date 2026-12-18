import { afterEach, describe, expect, it, vi } from "vitest";

import { checkSanityPrivacy } from "@/lib/sanity-health";

afterEach(() => {
  vi.restoreAllMocks();
});

function fakeClient(result: unknown) {
  return { fetch: vi.fn(async () => (result instanceof Error ? Promise.reject(result) : result)) };
}

describe("the Sanity privacy health check", () => {
  it("is healthy once orders are hidden and the site still sees its products", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 42, drafts: 0 }),
      anonymous: fakeClient(0),
      tokenSource: "read",
    });

    expect(report).toEqual({
      ok: true,
      tokenSource: "read",
      productsVisible: 42,
      draftsHidden: true,
      ordersPublic: false,
      problems: [],
    });
    expect(info).toHaveBeenCalledWith("[sanity] health ok=true token=read products=42 drafts-hidden=true orders-public=false");
  });

  it("flags orders anyone can read", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 42, drafts: 0 }),
      anonymous: fakeClient(17),
      tokenSource: "read",
    });

    expect(report.ok).toBe(false);
    expect(report.ordersPublic).toBe(true);
    expect(report.problems).toContain(
      "Orders or the drop password can be read without a key: move them to private ids (POST /api/health/sanity/private-ids)",
    );
  });

  it("flags a site that can't see its products (dataset private, key missing or wrong)", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 0, drafts: 0 }),
      anonymous: fakeClient(0),
      tokenSource: "none",
    });

    expect(report.ok).toBe(false);
    expect(report.problems).toEqual([
      "The site sees no products: set SANITY_READ_TOKEN in Netlify (a Viewer token) and redeploy",
      "No Sanity key on the server: set SANITY_READ_TOKEN",
    ]);
    expect(error).toHaveBeenCalledWith(expect.stringMatching(/^\[sanity\] health ok=false token=none products=0 /));
  });

  it("flags drafts leaking into the shop", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 42, drafts: 3 }),
      anonymous: fakeClient(0),
      tokenSource: "read",
    });

    expect(report.draftsHidden).toBe(false);
    expect(report.problems).toContain("The site can see unpublished drafts: its client must use the published perspective");
  });

  it("notes the fallback to the write key without failing", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 42, drafts: 0 }),
      anonymous: fakeClient(0),
      tokenSource: "api-fallback",
    });

    expect(report.ok).toBe(true);
    expect(report.problems).toEqual([]);
  });

  it("reports unknown, not safe, when the anonymous check itself fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const report = await checkSanityPrivacy({
      reader: fakeClient({ products: 42, drafts: 0 }),
      anonymous: fakeClient(new Error("network down")),
      tokenSource: "read",
    });

    expect(report.ordersPublic).toBe("unknown");
    expect(report.ok).toBe(false);
    expect(report.problems).toContain("Couldn't check whether orders are public: network down");
  });
});
