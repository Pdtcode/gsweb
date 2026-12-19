import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { posErrorResponse, posStripe, requirePosSession } from "@/lib/pos/http";
import { showSaleOnReader } from "@/lib/pos/reader";
import { stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Shows the sale being rung up on the card reader (an empty `lines` clears it),
 * so "Charge on reader" goes straight to the card prompt. Saves nothing.
 * Body: { readerId, lines: [{ variantId, quantity }], discountId? }
 */
export async function POST(request: Request) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const result = await showSaleOnReader(
      {
        db: prismaWrite,
        getPrices: getProductPrices,
        getDiscounts: () => sanityDiscountStore(posSanityWriter).list(),
        reader: stripeReaderGateway(posStripe()),
      },
      { readerId: body?.readerId, lines: body?.lines ?? [], discountId: body?.discountId },
    );

    return NextResponse.json({ result });
  } catch (error) {
    return posErrorResponse(error);
  }
}
