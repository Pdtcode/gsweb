import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { PosSaleError } from "@/lib/pos/sales";
import { POS_SESSION_COOKIE, pinFingerprint, verifySessionToken } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";

/** Signs POS session cookies. Falls back to the Sanity token, like the site password gate. */
export function posSessionSecret(): string {
  return process.env.POS_SESSION_SECRET || process.env.SANITY_API_TOKEN || "";
}

/**
 * Null if the request has a valid POS session; otherwise the response to send.
 * Every /api/pos route except login calls this first.
 */
export async function requirePosSession(): Promise<NextResponse | null> {
  const settings = await getPosSettings();

  if (!settings.enabled || !settings.pin) {
    return NextResponse.json({ error: "The POS is switched off in the Studio", code: "pos_disabled" }, { status: 403 });
  }

  const secret = posSessionSecret();

  if (!secret) {
    return NextResponse.json({ error: "POS is not configured", code: "pos_misconfigured" }, { status: 500 });
  }

  const token = (await cookies()).get(POS_SESSION_COOKIE)?.value;

  if (!verifySessionToken(token, pinFingerprint(settings.pin, secret), secret, new Date())) {
    return NextResponse.json({ error: "Please sign in", code: "signed_out" }, { status: 401 });
  }

  return null;
}

export function posErrorResponse(error: unknown): NextResponse {
  if (error instanceof PosSaleError) {
    return NextResponse.json({ error: error.message, code: error.code, details: error.details }, { status: error.status });
  }

  console.error("[pos] Unexpected error:", error);

  return NextResponse.json({ error: "Something went wrong. Try again.", code: "server_error" }, { status: 500 });
}

let stripeClient: Stripe | null = null;

export function posStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("Missing Stripe secret key");
  stripeClient ??= new Stripe(process.env.STRIPE_SECRET_KEY);

  return stripeClient;
}
