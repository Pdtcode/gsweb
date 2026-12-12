import { createClient } from "@sanity/client";

/**
 * POS settings, edited in Studio → Store Setup → POS.
 *
 * The production dataset is publicly readable, so the settings live in a
 * document whose id contains a dot ("settings.pos"): Sanity only serves those
 * with a token, so the PIN never appears in the public API.
 */
export const POS_SETTINGS_DOC_ID = "settings.pos";

// Changes in the Studio (switching the POS off, a new PIN) apply within this many seconds
const SETTINGS_REVALIDATE_SECONDS = 30;

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: false,
  apiVersion: "2023-05-03",
  token: process.env.SANITY_API_TOKEN,
});

export interface PosSettings {
  enabled: boolean;
  pin: string | null;
}

/** Fails closed: if the doc is missing or Sanity errors, the POS is off. */
export async function getPosSettings(): Promise<PosSettings> {
  // Local development only: `POS_DEV_PIN=1234 npm run dev` opens the POS
  // without a Studio doc. NODE_ENV is fixed at build time, so Netlify never
  // takes this path.
  if (process.env.NODE_ENV === "development" && process.env.POS_DEV_PIN) {
    return { enabled: true, pin: process.env.POS_DEV_PIN };
  }

  try {
    const doc = await sanityClient.fetch<{ enabled?: boolean; pin?: string } | null>(
      `*[_id == $id][0]{ enabled, pin }`,
      { id: POS_SETTINGS_DOC_ID },
      { next: { revalidate: SETTINGS_REVALIDATE_SECONDS } },
    );

    return { enabled: doc?.enabled === true, pin: doc?.pin?.trim() || null };
  } catch (error) {
    console.error("[pos] Failed to load POS settings from Sanity:", error);

    return { enabled: false, pin: null };
  }
}
