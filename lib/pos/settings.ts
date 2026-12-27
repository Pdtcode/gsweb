import { createClient } from "@sanity/client";

import type { PosPeople } from "@/lib/pos/session";

/**
 * POS settings, edited in Studio → Store Setup → POS.
 *
 * The production dataset is publicly readable, so the settings live in a
 * document whose id contains a dot ("settings.pos"): Sanity only serves those
 * with a token, so the staff list never appears in the public API.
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
  /** Who can sign in (each with their own passkeys): the owner and the staff list */
  people: PosPeople;
}

interface SettingsDoc {
  enabled?: boolean;
  ownerName?: string;
  staff?: Array<{ _key?: string; name?: string; active?: boolean; role?: string }>;
}

const OFF: PosSettings = { enabled: false, people: { ownerName: "", staff: [] } };

function toSettings(doc: SettingsDoc | null): PosSettings {
  return {
    enabled: doc?.enabled === true,
    people: {
      ownerName: doc?.ownerName?.trim() || "Owner",
      staff: (doc?.staff ?? []).map((member) => ({
        key: member._key ?? "",
        name: member.name?.trim() || "Staff",
        // On unless switched off in the Studio
        active: member.active !== false,
        role: member.role === "admin" ? ("admin" as const) : ("staff" as const),
      })),
    },
  };
}

/** Fails closed: if the doc is missing or Sanity errors, the POS is off. */
export async function getPosSettings(): Promise<PosSettings> {
  // Local development only: `POS_DEV=1 npm run dev` opens the POS without a
  // Studio doc (owner "Dev owner", staff "Dev staff"). NODE_ENV is fixed at
  // build time, so Netlify never takes this path.
  if (process.env.NODE_ENV === "development" && process.env.POS_DEV) {
    return toSettings({ enabled: true, ownerName: "Dev owner", staff: [{ _key: "dev", name: "Dev staff" }] });
  }

  try {
    const doc = await sanityClient.fetch<SettingsDoc | null>(
      `*[_id == $id][0]{ enabled, ownerName, staff[]{ _key, name, active, role } }`,
      { id: POS_SETTINGS_DOC_ID },
      { next: { revalidate: SETTINGS_REVALIDATE_SECONDS } },
    );

    return toSettings(doc);
  } catch (error) {
    console.error("[pos] Failed to load POS settings from Sanity:", error);

    return OFF;
  }
}
