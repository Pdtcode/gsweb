import { describe, expect, it, vi } from "vitest";

import { claimStudioRequest, STUDIO_REQUEST_MAX_AGE_MS } from "@/lib/studio-request";

const NOW = Date.parse("2026-12-21T12:00:00Z");
const ID = "exportRequests.0b9f6a52-6c1e-4a57-9d55-3f3b1c0e7a11";

/** Sanity, in memory: a patch with ifRevisionId fails if the doc changed, like the real one. */
function fakeSanity(docs: Array<Record<string, unknown>>) {
  const store = new Map<string, Record<string, unknown>>(docs.map((d) => [d._id as string, { _rev: "r1", ...d }]));
  let revs = 1;
  return {
    store,
    getDocument: vi.fn(async (id: string) => store.get(id)),
    patch: vi.fn((id: string) => {
      let rev: string | undefined;
      let fields: Record<string, unknown> = {};
      const p = {
        ifRevisionId(r: string) {
          rev = r;
          return p;
        },
        set(f: Record<string, unknown>) {
          fields = f;
          return p;
        },
        async commit() {
          const doc = store.get(id);
          if (!doc || (rev && doc._rev !== rev)) throw Object.assign(new Error("conflict"), { statusCode: 409 });
          store.set(id, { ...doc, ...fields, _rev: `r${++revs}` });
          return store.get(id);
        },
      };
      return p;
    }),
    delete: vi.fn(async (id: string) => {
      store.delete(id);
    }),
  };
}

const fresh = (extra: Record<string, unknown> = {}) => ({
  _id: ID,
  _type: "exportRequest",
  _createdAt: new Date(NOW - 10_000).toISOString(),
  ...extra,
});

describe("claimStudioRequest", () => {
  it("accepts a fresh request made in the Studio, once, and removes it", async () => {
    const client = fakeSanity([fresh()]);

    const first = await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW });
    expect(first).toEqual({ ok: true });
    expect(client.store.has(ID)).toBe(false);

    const again = await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW });
    expect(again).toMatchObject({ ok: false, status: 403 });
  });

  it("refuses a missing, malformed or public id without asking Sanity", async () => {
    const client = fakeSanity([fresh()]);
    for (const bad of [undefined, "", 42, "exportRequest-abc", "exportRequests.", "drafts.exportRequests.abc123abc123abc1", `${ID}/../x`]) {
      expect(await claimStudioRequest(client, bad, { type: "exportRequest", now: NOW })).toMatchObject({ ok: false, status: 400 });
    }
    expect(client.getDocument).not.toHaveBeenCalled();
  });

  it("refuses an id that doesn't exist", async () => {
    const client = fakeSanity([]);
    expect(await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW })).toMatchObject({ ok: false, status: 403 });
  });

  it("refuses a document of another type", async () => {
    const client = fakeSanity([fresh({ _type: "order" })]);
    expect(await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW })).toMatchObject({ ok: false, status: 403 });
    expect(client.store.has(ID)).toBe(true);
  });

  it("refuses a request older than the limit and cleans it up", async () => {
    const client = fakeSanity([fresh({ _createdAt: new Date(NOW - STUDIO_REQUEST_MAX_AGE_MS - 1).toISOString() })]);
    expect(await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW })).toMatchObject({ ok: false, status: 403 });
    expect(client.store.has(ID)).toBe(false);
  });

  it("refuses a request already marked used", async () => {
    const client = fakeSanity([fresh({ usedAt: new Date(NOW - 1000).toISOString() })]);
    expect(await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW })).toMatchObject({ ok: false, status: 403 });
  });

  it("lets only one of two simultaneous uses through", async () => {
    const client = fakeSanity([fresh()]);
    const results = await Promise.all([
      claimStudioRequest(client, ID, { type: "exportRequest", now: NOW }),
      claimStudioRequest(client, ID, { type: "exportRequest", now: NOW }),
    ]);
    expect(results.filter((r) => r.ok)).toHaveLength(1);
  });

  it("still succeeds if removing the used request fails", async () => {
    const client = fakeSanity([fresh()]);
    client.delete.mockRejectedValueOnce(new Error("network"));
    expect(await claimStudioRequest(client, ID, { type: "exportRequest", now: NOW })).toEqual({ ok: true });
    expect(client.store.get(ID)?.usedAt).toBeTruthy();
  });
});
