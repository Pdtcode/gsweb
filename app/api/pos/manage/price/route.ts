import { NextResponse } from "next/server";

import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { setPosPrice } from "@/lib/pos/manage";
import { sanityPriceStore } from "@/lib/pos/manage-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** Owner only. Body: { slug, priceCents }. Writes the Sanity product's price (store and POS read it there). */
export async function POST(request: Request) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await setPosPrice({ prices: sanityPriceStore(posSanityWriter) }, { slug: body?.slug, priceCents: body?.priceCents }),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
