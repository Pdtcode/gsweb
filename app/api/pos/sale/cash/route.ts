import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { createCashSale } from "@/lib/pos/cash";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { posErrorResponse, requirePosPerson } from "@/lib/pos/http";

export const dynamic = "force-dynamic";

/**
 * A cash sale: server-priced with no service fee, paid at once (stock taken).
 * Body: { lines: [{ variantId, quantity }], discountId? }
 */
export async function POST(request: Request) {
  const { person, denied } = await requirePosPerson();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const sale = await createCashSale(
      {
        db: prismaWrite,
        getPrices: getProductPrices,
        getDiscounts: () => sanityDiscountStore(posSanityWriter).list(),
        connectedAccountId: process.env.STRIPE_CONNECTED_ACCOUNT_ID,
        onPaid: async (orderId) => {
          await DualSyncService.syncExistingOrderToSanity(orderId);
        },
      },
      // Recorded on the sale: who was signed in, not anything the page sends
      { lines: body?.lines, soldBy: person.name, discountId: body?.discountId },
    );

    return NextResponse.json(sale, { status: 201 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
