import { afterEach, describe, expect, it, vi } from "vitest";

import { mapNeonOrderToSanity, upsertOrderInSanity, type NeonOrderWithRelations } from "@/lib/mappers/orderMapper";
import {
  legacyOrderDocId,
  moveDocToId,
  movePrivateDocs,
  neonOrderIdFromDocId,
  orderDocId,
} from "@/lib/sanity-private-ids";

afterEach(() => {
  vi.restoreAllMocks();
});

type Doc = Record<string, unknown> & { _id: string; _type: string };

/**
 * Sanity, in memory: transactions apply all-or-nothing like the real one, and
 * `fetch` answers the queries the migration uses. Documents whose id has a dot
 * are what an anonymous visitor can't read.
 */
function fakeSanity(initial: Doc[]) {
  const docs = new Map(initial.map((doc) => [doc._id, { ...doc, _rev: "r1", _createdAt: "c", _updatedAt: "u" }]));
  let failNextCommit = false;

  const client = {
    docs,
    failNextCommit: () => {
      failNextCommit = true;
    },
    getDocument: vi.fn(async (id: string) => docs.get(id) ?? undefined),
    fetch: vi.fn(async (query: string, params: Record<string, unknown> = {}) => {
      if (query.includes("$type")) return [...docs.values()].filter((d) => d._type === params.type).map((d) => d._id);
      throw new Error(`unexpected query ${query}`);
    }),
    transaction: () => {
      const ops: Array<(store: Map<string, Doc>) => void> = [];
      const tx = {
        createIfNotExists: (doc: Doc) => {
          ops.push((store) => {
            if (!store.has(doc._id)) store.set(doc._id, { ...doc });
          });

          return tx;
        },
        patch: (id: string, fn: (p: { set: (v: object) => unknown; setIfMissing: (v: object) => unknown }) => unknown) => {
          const changes: Array<[string, object]> = [];
          const p = {
            set: (v: object) => (changes.push(["set", v]), p),
            setIfMissing: (v: object) => (changes.push(["setIfMissing", v]), p),
          };

          fn(p);
          ops.push((store) => {
            const doc = store.get(id);

            if (!doc) throw new Error(`patch: ${id} missing`);
            for (const [kind, v] of changes) {
              for (const [k, value] of Object.entries(v)) if (kind === "set" || !(k in doc)) doc[k] = value;
            }
          });

          return tx;
        },
        delete: (id: string) => {
          ops.push((store) => store.delete(id));

          return tx;
        },
        commit: vi.fn(async () => {
          if (failNextCommit) {
            failNextCommit = false;
            throw new Error("Sanity down");
          }
          const staged = new Map([...docs].map(([k, v]) => [k, { ...v }]));

          for (const op of ops) op(staged);
          docs.clear();
          for (const [k, v] of staged) docs.set(k, v);
        }),
      };

      return tx;
    },
  };

  return client;
}

const publiclyReadable = (client: ReturnType<typeof fakeSanity>, type: string) =>
  [...client.docs.values()].filter((d) => d._type === type && !d._id.includes(".")).length;

const order = (id: string, over: Partial<NeonOrderWithRelations> = {}): NeonOrderWithRelations => ({
  id,
  orderNumber: "ORD-1",
  userId: "u1",
  total: 50,
  status: "PROCESSING",
  stripePaymentIntentId: "pi_1",
  shippingFirstName: "Sam",
  shippingLastName: "Lee",
  shippingEmail: "sam@example.com",
  shippingPhone: null,
  shippingAddress: "1 Main St",
  shippingCity: null,
  shippingState: null,
  shippingZipCode: null,
  shippingCountry: null,
  deliveryMethod: "shipping",
  pickupLocationId: null,
  pickupLocationName: null,
  shippingApartment: null,
  createdAt: new Date("2026-12-11T18:00:00Z"),
  updatedAt: new Date("2026-12-11T18:00:00Z"),
  User: { email: "sam@example.com", name: "Sam" },
  OrderItem: [],
  ...over,
});

describe("private Sanity ids for orders", () => {
  it("puts orders under a dotted id, which Sanity never shows to anonymous visitors", () => {
    expect(orderDocId("abc")).toBe("orders.abc");
    expect(mapNeonOrderToSanity(order("abc"))._id).toBe("orders.abc");
  });

  it("reads the database order id back from new, old and draft ids", () => {
    expect(neonOrderIdFromDocId("orders.abc")).toBe("abc");
    expect(neonOrderIdFromDocId("drafts.orders.abc")).toBe("abc");
    expect(neonOrderIdFromDocId(legacyOrderDocId("abc"))).toBe("abc");
    expect(neonOrderIdFromDocId("drafts.order-abc")).toBe("abc");
    expect(neonOrderIdFromDocId("product-1")).toBeNull();
    expect(neonOrderIdFromDocId("orders.")).toBeNull();
  });
});

describe("moving a document to a private id", () => {
  it("copies every field, Studio-only ones included, then removes the public copy, in one step", async () => {
    const sanity = fakeSanity([
      { _id: "order-abc", _type: "order", status: "SHIPPED", adminNotes: "fragile", trackingNumber: "1Z" },
    ]);

    expect(await moveDocToId(sanity as never, "order-abc", "orders.abc")).toBe("moved");
    expect(sanity.docs.has("order-abc")).toBe(false);
    expect(sanity.docs.get("orders.abc")).toMatchObject({
      _type: "order",
      status: "SHIPPED",
      adminNotes: "fragile",
      trackingNumber: "1Z",
    });
  });

  it("moves an open Studio draft along with it", async () => {
    const sanity = fakeSanity([
      { _id: "order-abc", _type: "order", status: "PROCESSING" },
      { _id: "drafts.order-abc", _type: "order", status: "SHIPPED", adminNotes: "unsaved note" },
    ]);

    await moveDocToId(sanity as never, "order-abc", "orders.abc");

    expect([...sanity.docs.keys()].sort()).toEqual(["drafts.orders.abc", "orders.abc"]);
    expect(sanity.docs.get("drafts.orders.abc")).toMatchObject({ adminNotes: "unsaved note" });
  });

  it("keeps both copies if Sanity fails, so nothing is ever lost", async () => {
    const sanity = fakeSanity([{ _id: "order-abc", _type: "order", adminNotes: "keep me" }]);

    sanity.failNextCommit();

    await expect(moveDocToId(sanity as never, "order-abc", "orders.abc")).rejects.toThrow("Sanity down");
    expect(sanity.docs.get("order-abc")).toMatchObject({ adminNotes: "keep me" });
    expect(sanity.docs.has("orders.abc")).toBe(false);
  });

  it("merges into a private copy that already exists, keeping its newer values", async () => {
    const sanity = fakeSanity([
      { _id: "order-abc", _type: "order", status: "PROCESSING", adminNotes: "from the old copy" },
      { _id: "orders.abc", _type: "order", status: "SHIPPED" },
    ]);

    expect(await moveDocToId(sanity as never, "order-abc", "orders.abc")).toBe("merged");
    expect(sanity.docs.get("orders.abc")).toMatchObject({ status: "SHIPPED", adminNotes: "from the old copy" });
    expect(sanity.docs.has("order-abc")).toBe(false);
  });

  it("does nothing when there's no public copy (already moved)", async () => {
    const sanity = fakeSanity([{ _id: "orders.abc", _type: "order" }]);

    expect(await moveDocToId(sanity as never, "order-abc", "orders.abc")).toBe("none");
  });
});

describe("the order sync after the move", () => {
  it("writes to the private id and first moves an order still at its old public id", async () => {
    const sanity = fakeSanity([{ _id: "order-abc", _type: "order", status: "PROCESSING", trackingNumber: "1Z" }]);

    await upsertOrderInSanity(sanity as never, mapNeonOrderToSanity(order("abc", { status: "SHIPPED" })));

    expect(sanity.docs.has("order-abc")).toBe(false);
    expect(sanity.docs.get("orders.abc")).toMatchObject({ status: "SHIPPED", trackingNumber: "1Z", orderNumber: "ORD-1" });
  });

  it("creates new orders privately", async () => {
    const sanity = fakeSanity([]);

    await upsertOrderInSanity(sanity as never, mapNeonOrderToSanity(order("new")));

    expect([...sanity.docs.keys()]).toEqual(["orders.new"]);
    expect(publiclyReadable(sanity, "order")).toBe(0);
  });
});

describe("moving everything private (owner's one-off)", () => {
  const start = () =>
    fakeSanity([
      { _id: "order-a", _type: "order", status: "PROCESSING" },
      { _id: "order-b", _type: "order", status: "SHIPPED", adminNotes: "note" },
      { _id: "orders.c", _type: "order", status: "DELIVERED" },
      { _id: "7a72d17a-pw", _type: "dropPassword", password: "secret" },
      { _id: "prod-1", _type: "product", name: "Hoodie" },
    ]);

  it("only reports what it would move until asked to apply", async () => {
    const sanity = start();
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const report = await movePrivateDocs(sanity as never, { apply: false });

    expect(report).toEqual({
      applied: false,
      orders: { public: 2, moved: 0, failed: [] },
      dropPassword: { public: 1, moved: 0, failed: [] },
    });
    expect(sanity.docs.has("order-a")).toBe(true);
    expect(info).toHaveBeenCalledWith("[sanity] private-ids applied=false orders-public=2 orders-moved=0 drop-password-public=1 drop-password-moved=0 failed=0");
  });

  it("moves every public order and the drop password, leaves products alone, and logs it", async () => {
    const sanity = start();
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const report = await movePrivateDocs(sanity as never, { apply: true });

    expect(report.orders).toEqual({ public: 2, moved: 2, failed: [] });
    expect(report.dropPassword).toEqual({ public: 1, moved: 1, failed: [] });
    expect(publiclyReadable(sanity, "order")).toBe(0);
    expect(publiclyReadable(sanity, "dropPassword")).toBe(0);
    expect(sanity.docs.get("settings.dropPassword")).toMatchObject({ password: "secret" });
    expect(sanity.docs.get("orders.b")).toMatchObject({ adminNotes: "note" });
    expect(sanity.docs.get("prod-1")).toMatchObject({ name: "Hoodie" });
    expect(info).toHaveBeenCalledWith(expect.stringContaining("orders-moved=2"));
  });

  it("carries on past one failure and reports it, so it can simply be run again", async () => {
    const sanity = start();

    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    sanity.failNextCommit();

    const report = await movePrivateDocs(sanity as never, { apply: true });

    expect(report.orders.moved).toBe(1);
    expect(report.orders.failed).toEqual([{ id: "order-a", error: "Sanity down" }]);
    expect(sanity.docs.has("order-a")).toBe(true);

    const again = await movePrivateDocs(sanity as never, { apply: true });

    expect(again.orders).toEqual({ public: 1, moved: 1, failed: [] });
    expect(publiclyReadable(sanity, "order")).toBe(0);
  });
});
