import { NextResponse } from "next/server";

import { inviteLink } from "@/lib/pos/passkey-http";
import { relyingParty } from "@/lib/pos/passkeys";
import { personByKey } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

export const dynamic = "force-dynamic";

/**
 * Local development only (`POS_DEV=1 npm run dev`): a setup link for the dev
 * owner (?person=staff-dev for the dev staff member), since the Studio button
 * points at the live site. NODE_ENV is fixed at build time, so this is a 404 on Netlify.
 */
export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development" || !process.env.POS_DEV) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const rp = relyingParty(request.headers.get("host"));
  const person = personByKey(new URL(request.url).searchParams.get("person") || "owner", (await getPosSettings()).people);

  if (!rp || rp.rpID !== "localhost" || !person) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { url } = await inviteLink(rp.origin, person, "dev");

  return NextResponse.json({ url });
}
