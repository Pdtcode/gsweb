import { describe, expect, it, vi } from "vitest";

import { planNewProduct } from "@/lib/pos/products";
import { sanityProductStore } from "@/lib/pos/products-sanity";

function fakeClient({ id = "prod-1", draft = false, count = 0 }: { id?: string | null; draft?: boolean; count?: number } = {}) {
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
    fetch: vi.fn(async (query: string) => (query.startsWith("count(") ? count : id)),
    getDocument: vi.fn(async (docId: string) => (draft && docId.startsWith("drafts.") ? { _id: docId } : null)),
    create: vi.fn(async (doc: object) => doc),
  };
}

const store = (client: ReturnType<typeof fakeClient>) => sanityProductStore({ ...client, transaction: () => client.transaction } as any);

describe("POS products in Sanity", () => {
  it("counts a web address as taken by any product, drafts included", async () => {
    const client = fakeClient({ count: 1 });

    expect(await store(client).slugTaken("tour-tee")).toBe(true);
    expect(client.fetch.mock.calls[0][0]).toBe(`count(*[_type == "product" && slug.current == $slug])`);
    expect(await store(fakeClient({ count: 0 })).slugTaken("tour-tee")).toBe(false);
  });

  it("creates the product as a published document, so the store sync picks it up", async () => {
    const client = fakeClient();
    const { sanityDoc } = planNewProduct({ name: "Tour Tee", priceCents: 3500, variants: [{ stock: 1 }] });

    await store(client).create(sanityDoc);

    expect(client.create).toHaveBeenCalledWith(sanityDoc);
    expect(sanityDoc._id).not.toMatch(/^drafts\./);
  });

  it("switches the product off in the store, the open Studio draft too", async () => {
    const client = fakeClient({ draft: true });

    expect(await store(client).setActive("hoodie", false)).toBe(true);
    expect(client.patches).toEqual([
      ["prod-1", { isActive: false }],
      ["drafts.prod-1", { isActive: false }],
    ]);
    expect(client.transaction.commit).toHaveBeenCalled();
  });

  it("reports a product that isn't in Sanity", async () => {
    const client = fakeClient({ id: null });

    expect(await store(client).setActive("ghost", true)).toBe(false);
    expect(client.transaction.commit).not.toHaveBeenCalled();
  });
});
