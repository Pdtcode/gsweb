import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posSessionSecret } from "@/lib/pos/http";
import { createInvite, relyingParty, type RelyingParty } from "@/lib/pos/passkeys";
import { qrDataUrl } from "@/lib/pos/qr";
import { POS_SESSION_COOKIE, POS_SESSION_HOURS, createSessionToken, type PosPerson } from "@/lib/pos/session";
import { getPosSettings, type PosSettings } from "@/lib/pos/settings";

/** Shared by the passkey routes (app/api/pos/passkey/*). */

type Ready = { settings: PosSettings; secret: string; rp: RelyingParty; denied: null } | { denied: NextResponse };

/** The POS is on, configured, and this is our own site; or the response to send. */
export async function passkeyContext(request: Request): Promise<Ready> {
  const settings = await getPosSettings();
  const secret = posSessionSecret();

  if (!settings.enabled || !secret) {
    return { denied: NextResponse.json({ error: "The POS is switched off in the Studio", code: "pos_disabled" }, { status: 403 }) };
  }

  const rp = relyingParty(request.headers.get("host"));

  if (!rp) {
    return { denied: NextResponse.json({ error: "Passkeys only work on the shop's own address", code: "wrong_site" }, { status: 400 }) };
  }

  return { settings, secret, rp, denied: null };
}

export function setSessionCookie(response: NextResponse, person: PosPerson, passkeyId: string, secret: string) {
  const expiresAt = new Date(Date.now() + POS_SESSION_HOURS * 3600_000);

  response.cookies.set(POS_SESSION_COOKIE, createSessionToken(person, passkeyId, secret, expiresAt), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/**
 * A one-time setup link and its QR code. The code is in the # part of the
 * link, so it never reaches server logs or another site as a referrer.
 */
export async function inviteLink(origin: string, person: PosPerson, createdBy: string | null) {
  const { token, expiresAt } = await createInvite(prismaWrite, { person, createdBy, now: new Date() });
  const url = `${origin}/pos/setup#${token}`;

  return { url, qr: await qrDataUrl(url), expiresAt, person };
}
