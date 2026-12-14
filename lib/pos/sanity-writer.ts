import { createClient } from "@sanity/client";

/** Sanity with gsweb's server token, for the owner's POS edits (prices, the inventory log). */
export const posSanityWriter = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: false,
  apiVersion: "2023-05-03",
  token: process.env.SANITY_API_TOKEN,
});
