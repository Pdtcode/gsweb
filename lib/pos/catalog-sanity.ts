import type { ColorPhotos } from "@/lib/pos/catalog";
import { client as sanityClient } from "@/sanity/lib/client";

/**
 * The colour-tagged photos of products (Studio: the "Color" field on each
 * photo), main photo first, so the POS picker can show each colorway.
 */
export async function getProductColorPhotos(slugs: string[]): Promise<ColorPhotos> {
  const products = await sanityClient.fetch<
    Array<{ slug: string; main?: { color?: string; url?: string } | null; images?: Array<{ color?: string; url?: string }> | null }>
  >(
    `*[_type == "product" && slug.current in $slugs && !(_id in path("drafts.**"))]{
      "slug": slug.current,
      "main": mainImage{ color, "url": asset->url },
      "images": images[]{ color, "url": asset->url }
    }`,
    { slugs },
  );
  const photos: ColorPhotos = new Map();

  for (const product of products) {
    const tagged = [product.main, ...(product.images ?? [])].filter(
      (photo): photo is { color: string; url: string } => Boolean(photo?.color?.trim() && photo.url),
    );

    if (tagged.length > 0) photos.set(product.slug, tagged);
  }

  return photos;
}
