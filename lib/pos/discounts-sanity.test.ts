import { describe, expect, it, vi } from "vitest";

import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";

const input = {
  name: "Pop-up $5 off",
  type: "fixed" as const,
  value: 5,
  applies: "auto" as const,
  isActive: true,
  startsAt: "2026-12-20T16:00:00.000Z",
  endsAt: null,
  minSpendCents: 2500,
  productSlugs: ["hoodie"],
};

function fakeClient(existingType: string | null = "posDiscount") {
  const ops: unknown[] = [];
  const patch = {
    set: vi.fn((v) => (ops.push(["set", v]), patch)),
    unset: vi.fn((v) => (ops.push(["unset", v]), patch)),
    commit: vi.fn(async () => ({})),
  };
  const tx = { delete: vi.fn((id) => (ops.push(["delete", id]), tx)), commit: vi.fn(async () => ({})) };

  return {
    ops,
    patch,
    tx,
    client: {
      fetch: vi.fn(async () => [
        { _id: "a", name: "Friends", type: "percentage", value: 10, applies: "pick", isActive: true, minSpend: 25.5, productSlugs: null },
      ]),
      getDocument: vi.fn(async () => (existingType ? { _id: "a", _type: existingType } : null)),
      create: vi.fn(async (doc: object) => ({ _id: "new", ...doc })),
      patch: vi.fn(() => patch),
      transaction: vi.fn(() => tx),
    },
  };
}

describe("POS discounts in Sanity", () => {
  it("reads discounts, with the minimum spend in cents and no product list meaning every product", async () => {
    const { client } = fakeClient();

    expect(await sanityDiscountStore(client as any).list()).toEqual([
      {
        id: "a",
        name: "Friends",
        type: "percentage",
        value: 10,
        applies: "pick",
        isActive: true,
        startsAt: null,
        endsAt: null,
        minSpendCents: 2550,
        productSlugs: [],
      },
    ]);
  });

  it("creates a new discount document", async () => {
    const { client } = fakeClient();

    expect(await sanityDiscountStore(client as any).save(null, input)).toBe("new");
    expect(client.create).toHaveBeenCalledWith({
      _type: "posDiscount",
      name: "Pop-up $5 off",
      type: "fixed",
      value: 5,
      applies: "auto",
      isActive: true,
      startsAt: "2026-12-20T16:00:00.000Z",
      minSpend: 25,
      productSlugs: ["hoodie"],
    });
  });

  it("updates an existing one, clearing fields that were emptied", async () => {
    const { client, ops } = fakeClient();

    await sanityDiscountStore(client as any).save("a", { ...input, startsAt: null, minSpendCents: null });

    expect(ops).toContainEqual(["unset", ["startsAt", "endsAt", "minSpend"]]);
    expect(ops).toContainEqual(["set", expect.objectContaining({ name: "Pop-up $5 off", productSlugs: ["hoodie"] })]);
  });

  it("won't edit or delete a document that isn't a POS discount", async () => {
    const { client } = fakeClient("product");
    const store = sanityDiscountStore(client as any);

    expect(await store.save("a", input)).toBeNull();
    expect(await store.remove("a")).toBe(false);
    expect(client.patch).not.toHaveBeenCalled();
  });

  it("deletes a discount and any open Studio draft of it", async () => {
    const { client, ops } = fakeClient();

    expect(await sanityDiscountStore(client as any).remove("a")).toBe(true);
    expect(ops).toEqual([
      ["delete", "a"],
      ["delete", "drafts.a"],
    ]);
  });
});
