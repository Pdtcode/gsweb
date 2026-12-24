import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { posErrorResponse, posStripe, requirePosPerson } from "@/lib/pos/http";
import { createReaderSale } from "@/lib/pos/reader";
import { stripeReaderGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Starts a card-reader sale: server-priced PENDING order + stock holds + a
 * card payment sent to the chosen Stripe reader. With `review: true` the reader
 * first shows the order with Pay / Cancel buttons for the customer.
 * Body: { readerId, lines: [{ variantId, quantity }], discountId?, review? }
 */
export async function POST(request: Request) {
  const { person, denied } = await requirePosPerson();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const sale = await createReaderSale(
      {
        db: prismaWrite,
        getPrices: getProductPrices,
        getDiscounts: () => sanityDiscountStore(posSanityWriter).list(),
        connectedAccountId: process.env.STRIPE_CONNECTED_ACCOUNT_ID,
        reader: stripeReaderGateway(posStripe()),
      },
      // Recorded on the sale: who was signed in, not anything the page sends
      {
        lines: body?.lines,
        readerId: body?.readerId,
        soldBy: person.name,
        discountId: body?.discountId,
        review: body?.review === true,
      },
    );

    return NextResponse.json(sale, { status: 201 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
