import { NextResponse } from "next/server";

import { client } from "@/sanity/lib/client";
import { activeDropSettingsQuery, dropExclusiveProductsQuery } from "@/lib/queries";

/**
 * The drop page's Sanity content. The browser has no Sanity key (the dataset
 * is private), so the drop pages read it through here. Same data as before.
 */
export async function GET() {
  try {
    const [settings, exclusiveProducts] = await Promise.all([
      client.fetch(activeDropSettingsQuery),
      client.fetch(dropExclusiveProductsQuery),
    ]);

    return NextResponse.json(
      { settings: settings ?? {}, exclusiveProducts: exclusiveProducts ?? [] },
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=60" } },
    );
  } catch (error) {
    console.error("[sanity] drop-content-failed", error);

    return NextResponse.json({ error: "Couldn't load the drop" }, { status: 503 });
  }
}
