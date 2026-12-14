import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { getPosCatalog } from "@/lib/pos/catalog";
import { getProductColorPhotos } from "@/lib/pos/catalog-sanity";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    // The direct connection, so stock and holds are never read stale
    return NextResponse.json({ products: await getPosCatalog({ db: prismaWrite, getPrices: getProductPrices, getColorPhotos: getProductColorPhotos }) });
  } catch (error) {
    return posErrorResponse(error);
  }
}
