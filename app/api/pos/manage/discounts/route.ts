import { NextResponse } from "next/server";

import { parseDiscountInput } from "@/lib/pos/discounts";
import { sanityDiscountStore } from "@/lib/pos/discounts-sanity";
import { posErrorResponse, requirePosManager } from "@/lib/pos/http";
import { PosSaleError } from "@/lib/pos/sales";
import { posSanityWriter } from "@/lib/pos/sanity-writer";

export const dynamic = "force-dynamic";

const store = () => sanityDiscountStore(posSanityWriter);

/** Owner only: every POS discount, on or off. */
export async function GET() {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    return NextResponse.json({ discounts: await store().list() });
  } catch (error) {
    return posErrorResponse(error);
  }
}

/** Owner only: create ({ ...discount }) or update ({ id, ...discount }) a POS discount. */
export async function POST(request: Request) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const body = await request.json().catch(() => null);
    let input;

    try {
      input = parseDiscountInput(body);
    } catch (error) {
      throw new PosSaleError("bad_request", (error as Error).message);
    }

    const id = await store().save(typeof body?.id === "string" && body.id ? body.id : null, input);

    if (!id) throw new PosSaleError("sale_not_found", "That discount no longer exists");

    return NextResponse.json({ id });
  } catch (error) {
    return posErrorResponse(error);
  }
}

/** Owner only: ?id= deletes a POS discount. Past sales keep the discount they got. */
export async function DELETE(request: Request) {
  const { denied } = await requirePosManager();

  if (denied) return denied;

  try {
    const id = new URL(request.url).searchParams.get("id") ?? "";

    if (!(await store().remove(id))) throw new PosSaleError("sale_not_found", "That discount no longer exists");

    return NextResponse.json({ ok: true });
  } catch (error) {
    return posErrorResponse(error);
  }
}
