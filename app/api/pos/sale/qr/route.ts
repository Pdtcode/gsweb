import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";
import { posErrorResponse, posStripe, requirePosPerson } from "@/lib/pos/http";
import { createQrSale } from "@/lib/pos/qr";
import { stripeCheckoutGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

/**
 * Starts a QR sale: server-priced PENDING order + stock holds + a Stripe
 * Checkout page, returned as a link and a QR code image.
 * Body: { lines: [{ variantId, quantity }] }
 */
export async function POST(request: Request) {
  const { person, denied } = await requirePosPerson();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const sale = await createQrSale(
      {
        db: prismaWrite,
        getPrices: getProductPrices,
        getDiscounts: () => sanityDiscountStore(posSanityWriter).list(),
        connectedAccountId: process.env.STRIPE_CONNECTED_ACCOUNT_ID,
        checkout: stripeCheckoutGateway(posStripe()),
        // The customer comes back to the site the POS runs on
        siteUrl: new URL(request.url).origin,
      },
      // Recorded on the sale: who was signed in, not anything the phone sends
      { lines: body?.lines, soldBy: person.name, discountId: body?.discountId },
    );

    return NextResponse.json(sale, { status: 201 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
