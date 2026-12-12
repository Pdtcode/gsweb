import { NextResponse } from "next/server";

import { requirePosPerson } from "@/lib/pos/http";

export const dynamic = "force-dynamic";

/** Who is signed in to the POS: { person: { key, name, role } }, or 401. */
export async function GET() {
  const { person, denied } = await requirePosPerson();

  if (denied) return denied;

  return NextResponse.json({ person });
}
