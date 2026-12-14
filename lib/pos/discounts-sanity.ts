import type { SanityClient } from "@sanity/client";

import type { DiscountInput, PosDiscount } from "@/lib/pos/discounts";

/**
 * POS discounts are `posDiscount` documents in Sanity (Studio → Store Setup →
 * POS Discounts), edited there or from the POS Admin screen with gsweb's
 * server token. Not secret, so plain ids. The minimum spend is in dollars
 * there, like promo codes, and in cents here.
 */
interface DiscountDoc {
  _id: string;
  name?: string;
  type?: string;
  value?: number;
  applies?: string;
  isActive?: boolean;
  startsAt?: string | null;
  endsAt?: string | null;
  minSpend?: number | null;
  productSlugs?: string[] | null;
}

const LIST_QUERY = `*[_type == "posDiscount" && !(_id in path("drafts.**"))] | order(_createdAt desc){
  _id, name, type, value, applies, isActive, startsAt, endsAt, minSpend, productSlugs
}`;

function toDiscount(doc: DiscountDoc): PosDiscount {
  return {
    id: doc._id,
    name: doc.name?.trim() || "Discount",
    type: doc.type === "fixed" ? "fixed" : "percentage",
    value: Number(doc.value) || 0,
    applies: doc.applies === "auto" ? "auto" : "pick",
    isActive: doc.isActive === true,
    startsAt: doc.startsAt ?? null,
    endsAt: doc.endsAt ?? null,
    minSpendCents: doc.minSpend ? Math.round(doc.minSpend * 100) : null,
    productSlugs: doc.productSlugs ?? [],
  };
}

export function sanityDiscountStore(client: SanityClient) {
  const isDiscount = async (id: string) =>
    typeof id === "string" && !id.startsWith("drafts.") && (await client.getDocument(id))?._type === "posDiscount";

  return {
    async list(): Promise<PosDiscount[]> {
      return (await client.fetch<DiscountDoc[]>(LIST_QUERY, {}, { cache: "no-store" })).map(toDiscount);
    },

    /** Creates (id null) or updates a discount. Returns its id, or null if `id` isn't a POS discount. */
    async save(id: string | null, input: DiscountInput): Promise<string | null> {
      const fields = {
        name: input.name,
        type: input.type,
        value: input.value,
        applies: input.applies,
        isActive: input.isActive,
        ...(input.startsAt ? { startsAt: input.startsAt } : {}),
        ...(input.endsAt ? { endsAt: input.endsAt } : {}),
        ...(input.minSpendCents ? { minSpend: input.minSpendCents / 100 } : {}),
        productSlugs: input.productSlugs,
      };

      if (!id) return (await client.create({ _type: "posDiscount", ...fields }))._id;
      if (!(await isDiscount(id))) return null;

      const cleared = [
        input.startsAt ? null : "startsAt",
        input.endsAt ? null : "endsAt",
        input.minSpendCents ? null : "minSpend",
      ].filter((field): field is string => field !== null);
      let patch = client.patch(id).set(fields);

      if (cleared.length > 0) patch = patch.unset(cleared);
      await patch.commit();

      return id;
    },

    async remove(id: string): Promise<boolean> {
      if (!(await isDiscount(id))) return false;
      await client.transaction().delete(id).delete(`drafts.${id}`).commit();

      return true;
    },
  };
}
