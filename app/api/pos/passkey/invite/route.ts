import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse } from "@/lib/pos/http";
import { passkeyContext } from "@/lib/pos/passkey-http";
import { readInvite } from "@/lib/pos/passkeys";

export const dynamic = "force-dynamic";

/** For the setup page: who this invite is for. POST so the code stays out of URLs and logs. */
export async function POST(request: Request) {
  const ctx = await passkeyContext(request);

  if (ctx.denied) return ctx.denied;

  const body = await request.json().catch(() => null);

  try {
    const { person, expiresAt } = await readInvite(prismaWrite, body?.token, ctx.settings.people, new Date());

    return NextResponse.json({ name: person.name, role: person.role, expiresAt });
  } catch (error) {
    return posErrorResponse(error);
  }
}
