import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { restorePosProduct } from "@/lib/pos/products";
import { sanityProductStore } from "@/lib/pos/products-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** Owner only. Body: { archiveId }. Undoes a removal (and puts it back online if it was taken off there). */
export async function POST(request: Request) {
  const { person, denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await restorePosProduct(
        { db: prismaWrite, store: sanityProductStore(posSanityWriter) },
        { archiveId: body?.archiveId },
        { by: person?.name ?? null },
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
