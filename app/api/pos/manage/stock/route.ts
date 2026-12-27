import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { setPosStock } from "@/lib/pos/manage";
import { sanityAdjustmentLog } from "@/lib/pos/manage-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** Owner only. Body: { sku, previousStock, newStock }. 409 stock_changed (with currentStock) if a sale got in first. */
export async function POST(request: Request) {
  const { person, denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await setPosStock(
        { db: prismaWrite, log: sanityAdjustmentLog(posSanityWriter) },
        { sku: body?.sku, previousStock: body?.previousStock, newStock: body?.newStock, changedBy: person.name },
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
