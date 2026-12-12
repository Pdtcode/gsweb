import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { createStripeAppSale } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

/** Starts a Stripe-app sale: server-priced PENDING order + stock holds. Body: { lines: [{ variantId, quantity }] } */
export async function POST(request: Request) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    const sale = await createStripeAppSale(
      { db: prismaWrite, getPrices: getProductPrices, connectedAccountId: process.env.STRIPE_CONNECTED_ACCOUNT_ID },
      { lines: body?.lines },
    );

    return NextResponse.json(sale, { status: 201 });
  } catch (error) {
    return posErrorResponse(error);
  }
}
