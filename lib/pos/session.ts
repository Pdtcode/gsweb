import crypto from "crypto";

/**
 * POS sign-in with one shared PIN, set in Studio → Store Setup → POS.
 *
 * The cookie holds only an expiry and a signature over (expiry, PIN
 * fingerprint). Changing the PIN changes the fingerprint, which signs every
 * phone out. The PIN itself never leaves the server.
 */
export const POS_SESSION_COOKIE = "pos_session";
export const POS_SESSION_HOURS = 12;

const hmac = (secret: string, value: string) => crypto.createHmac("sha256", secret).update(value).digest("hex");

export function pinFingerprint(pin: string, secret: string): string {
  return hmac(secret, `pos-pin:${pin}`);
}

export function createSessionToken(pinFp: string, secret: string, expiresAt: Date): string {
  const exp = String(expiresAt.getTime());

  return `${exp}.${hmac(secret, `pos-session:${exp}:${pinFp}`)}`;
}

export function verifySessionToken(token: string | undefined, pinFp: string, secret: string, now: Date): boolean {
  if (!token) return false;

  const [exp, sig, ...rest] = token.split(".");

  if (!exp || !sig || rest.length > 0 || !/^\d+$/.test(exp)) return false;
  if (Number(exp) <= now.getTime()) return false;

  return safeEqual(sig, hmac(secret, `pos-session:${exp}:${pinFp}`));
}

export function pinMatches(given: unknown, actual: string): boolean {
  if (typeof given !== "string" || given.length === 0 || !actual) return false;

  return safeEqual(hmac("pin-compare", given), hmac("pin-compare", actual));
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && crypto.timingSafeEqual(left, right);
}
