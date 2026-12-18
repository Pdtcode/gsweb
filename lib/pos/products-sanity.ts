import type { SanityClient } from "@sanity/client";

import type { ProductCatalogStore } from "@/lib/pos/products";

/** Products made or switched off in the POS Admin, written with gsweb's server token. */
export function sanityProductStore(client: SanityClient): ProductCatalogStore {
  return {
    async slugTaken(slug) {
      // The server token sees drafts too: an unpublished product's address counts as taken
      return (await client.fetch<number>(`count(*[_type == "product" && slug.current == $slug])`, { slug })) > 0;
    },

    async create(doc) {
      await client.create(doc);
    },

    async setActive(slug, isActive) {
      const id = await client.fetch<string | null>(
        `*[_type == "product" && slug.current == $slug && !(_id in path("drafts.**"))][0]._id`,
        { slug },
      );

      if (!id) return false;

      // A draft left open in the Studio would undo this when published
      const draftId = `drafts.${id}`;
      const draft = await client.getDocument(draftId);
      const tx = client.transaction().patch(id, (p) => p.set({ isActive }));

      if (draft) tx.patch(draftId, (p) => p.set({ isActive }));
      await tx.commit();

      return true;
    },
  };
}
