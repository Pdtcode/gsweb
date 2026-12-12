import { NextResponse } from "next/server";

import { POS_SESSION_COOKIE } from "@/lib/pos/session";

export async function POST() {
  const response = NextResponse.json({ ok: true });

  response.cookies.delete(POS_SESSION_COOKIE);

  return response;
}
