import { createClient } from "@sanity/client";

import type { PosPeople } from "@/lib/pos/session";

/**
 * POS settings, edited in Studio → Store Setup → POS.
 *
 * The production dataset is publicly readable, so the settings live in a
 * document whose id contains a dot ("settings.pos"): Sanity only serves those
 * with a token, so the PINs never appear in the public API.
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
  /** Who can sign in: the owner PIN ("pin" in the Studio) and the staff list */
  people: PosPeople;
}

interface SettingsDoc {
  enabled?: boolean;
  pin?: string;
  ownerName?: string;
  staff?: Array<{ _key?: string; name?: string; pin?: string; active?: boolean }>;
}

const OFF: PosSettings = { enabled: false, people: { ownerPin: "", ownerName: "", staff: [] } };

function toSettings(doc: SettingsDoc | null): PosSettings {
  const ownerPin = doc?.pin?.trim() || "";

  return {
    // The owner PIN is required: without it nobody can refund, so the POS stays closed
    enabled: doc?.enabled === true && ownerPin !== "",
    people: {
      ownerPin,
      ownerName: doc?.ownerName?.trim() || "Owner",
      staff: (doc?.staff ?? []).map((member) => ({
        key: member._key ?? "",
        name: member.name?.trim() || "Staff",
        pin: member.pin?.trim() || "",
        // On unless switched off in the Studio
        active: member.active !== false,
      })),
    },
  };
}

/** Fails closed: if the doc is missing or Sanity errors, the POS is off. */
export async function getPosSettings(): Promise<PosSettings> {
  // Local development only: `POS_DEV_PIN=1234 npm run dev` opens the POS
  // without a Studio doc. NODE_ENV is fixed at build time, so Netlify never
  // takes this path.
  if (process.env.NODE_ENV === "development" && process.env.POS_DEV_PIN) {
    // POS_DEV_STAFF_PIN adds a staff member, to try what staff can't do
    return toSettings({
      enabled: true,
      pin: process.env.POS_DEV_PIN,
      ownerName: "Dev owner",
      staff: process.env.POS_DEV_STAFF_PIN ? [{ _key: "dev", name: "Dev staff", pin: process.env.POS_DEV_STAFF_PIN }] : [],
    });
  }

  try {
    const doc = await sanityClient.fetch<SettingsDoc | null>(
      `*[_id == $id][0]{ enabled, pin, ownerName, staff[]{ _key, name, pin, active } }`,
      { id: POS_SETTINGS_DOC_ID },
      { next: { revalidate: SETTINGS_REVALIDATE_SECONDS } },
    );

    return toSettings(doc);
  } catch (error) {
    console.error("[pos] Failed to load POS settings from Sanity:", error);

    return OFF;
  }
}
