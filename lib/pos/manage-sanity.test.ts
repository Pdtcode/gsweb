import { describe, expect, it, vi } from "vitest";

import { sanityAdjustmentLog, sanityPriceStore } from "@/lib/pos/manage-sanity";

function fakeClient({ id = "prod-1", draft = false }: { id?: string | null; draft?: boolean } = {}) {
  const patches: Array<[string, unknown]> = [];
  const transaction = {
    patch: vi.fn((docId: string, fn: (p: { set: (v: unknown) => unknown }) => unknown) => {
      fn({ set: (value) => patches.push([docId, value]) });

      return transaction;
    }),
    commit: vi.fn(async () => ({})),
  };

  return {
    patches,
    transaction,
    fetch: vi.fn(async () => id),
    getDocument: vi.fn(async (docId: string) => (draft && docId.startsWith("drafts.") ? { _id: docId } : null)),
    create: vi.fn(async (doc: object) => doc),
  };
}

describe("prices in Sanity", () => {
  it("sets the published product's price", async () => {
    const client = fakeClient();
    const tx = client.transaction;

    expect(await sanityPriceStore({ ...client, transaction: () => tx } as any).setPrice("tee", 35)).toBe(true);
    expect(client.patches).toEqual([["prod-1", { price: 35 }]]);
    expect(tx.commit).toHaveBeenCalled();
  });

  it("also updates an unpublished Studio draft, so publishing it later doesn't bring the old price back", async () => {
    const client = fakeClient({ draft: true });

    await sanityPriceStore({ ...client, transaction: () => client.transaction } as any).setPrice("tee", 35);

    expect(client.patches).toEqual([
      ["prod-1", { price: 35 }],
      ["drafts.prod-1", { price: 35 }],
    ]);
  });

  it("reports a product that doesn't exist", async () => {
    const client = fakeClient({ id: null });

    expect(await sanityPriceStore({ ...client, transaction: () => client.transaction } as any).setPrice("ghost", 1)).toBe(false);
    expect(client.transaction.commit).not.toHaveBeenCalled();
  });
});

describe("the inventory log in Sanity", () => {
  it("writes a resolved 'set' adjustment the Studio can show and undo", async () => {
    const client = fakeClient();

    await sanityAdjustmentLog(client as any, () => new Date("2026-12-14T18:00:00Z")).record({
      productName: "Hoodie",
      productSlug: "hoodie",
      sku: "HOODIE-M",
      variantLabel: "M",
      previousStock: 3,
      newStock: 10,
      changedBy: "Peter (POS)",
      status: "applied",
    });

    expect(client.create).toHaveBeenCalledWith({
      _type: "inventoryAdjustment",
      kind: "set",
      productName: "Hoodie",
      productSlug: "hoodie",
      sku: "HOODIE-M",
      variantLabel: "M",
      previousStock: 3,
      newStock: 10,
      changedBy: "Peter (POS)",
      status: "applied",
      note: "Changed in the POS",
      resolvedAt: "2026-12-14T18:00:00.000Z",
    });
  });
});
