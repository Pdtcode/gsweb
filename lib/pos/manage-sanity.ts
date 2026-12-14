import type { SanityClient } from "@sanity/client";

import type { AdjustmentLog, PriceStore } from "@/lib/pos/manage";

/** Prices on Sanity product documents, written with gsweb's server token. */
export function sanityPriceStore(client: SanityClient): PriceStore {
  return {
    async setPrice(slug, price) {
      const id = await client.fetch<string | null>(
        `*[_type == "product" && slug.current == $slug && !(_id in path("drafts.**"))][0]._id`,
        { slug },
      );

      if (!id) return false;

      // A draft someone left open in the Studio would bring the old price back when published
      const draftId = `drafts.${id}`;
      const draft = await client.getDocument(draftId);
      const tx = client.transaction().patch(id, (p) => p.set({ price }));

      if (draft) tx.patch(draftId, (p) => p.set({ price }));
      await tx.commit();

      return true;
    },
  };
}

/** POS stock changes as `inventoryAdjustment` docs: Studio → Store Setup → Inventory Log, with undo. */
export function sanityAdjustmentLog(client: SanityClient, now: () => Date = () => new Date()): AdjustmentLog {
  return {
    async record(entry) {
      await client.create({
        _type: "inventoryAdjustment",
        kind: "set",
        ...entry,
        note: "Changed in the POS",
        resolvedAt: now().toISOString(),
      });
    },
  };
}
