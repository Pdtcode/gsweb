import { NextResponse } from "next/server";

import { isUsable } from "@/lib/pos/discounts";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** The discounts usable right now, for the till to preview (the sale is priced again on the server). */
export async function GET() {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const now = new Date();
    const discounts = (await sanityDiscountStore(posSanityWriter).list()).filter((discount) => isUsable(discount, now));

    return NextResponse.json({ discounts });
  } catch (error) {
    return posErrorResponse(error);
  }
}
