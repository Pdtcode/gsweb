import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { createPosProduct, listArchivedProducts } from "@/lib/pos/products";
import { sanityProductStore } from "@/lib/pos/products-sanity";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

/** Owner and admins: the products removed from the POS (restorable). */
export async function GET() {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    return NextResponse.json({ archived: await listArchivedProducts(prismaWrite) });
  } catch (error) {
    return posErrorResponse(error);
  }
}

/** Owner only. Body: { name, priceCents, variants: [{ color?, size?, stock }] }. Hidden from the website at first. */
export async function POST(request: Request) {
  const { person, denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);

    return NextResponse.json(
      await createPosProduct(
        { db: prismaWrite, store: sanityProductStore(posSanityWriter) },
        { name: body?.name, priceCents: body?.priceCents, variants: body?.variants },
        { by: person?.name ?? null },
      ),
    );
  } catch (error) {
    return posErrorResponse(error);
  }
}
