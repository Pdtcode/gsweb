import { NextResponse } from "next/server";

import { getProductPrices } from "@/lib/checkout-pricing-server";
import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { listManagedProducts } from "@/lib/pos/manage";

export const dynamic = "force-dynamic";

/** Owner and admins: every live product with its price, stock on hand and stock held. */
export async function GET() {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    return NextResponse.json({ products: await listManagedProducts({ db: prismaWrite, getPrices: getProductPrices }) });
  } catch (error) {
    return posErrorResponse(error);
  }
}
