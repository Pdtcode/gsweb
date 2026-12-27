import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { removePosProduct } from "@/lib/pos/products";
import { sanityProductStore } from "@/lib/pos/products-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** Owner only. Body: { productId, scope: "pos" | "everywhere" }. Nothing is deleted: it's archived. */
export async function POST(request: Request) {
  const { person, denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await removePosProduct(
        { db: prismaWrite, store: sanityProductStore(posSanityWriter), getPrices: getProductPrices },
        { productId: body?.productId, scope: body?.scope ?? "pos" },
        { by: person?.name ?? null },
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
