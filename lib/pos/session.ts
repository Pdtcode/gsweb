import crypto from "crypto";

/**
 * POS sign-in, with PINs set in Studio → Store Setup → POS: the owner's PIN
 * (can refund) and one PIN per staff member (can sell, can't refund).
 *
 * The cookie holds an expiry, who signed in and a signature over those plus a
 * fingerprint of that person's PIN and the owner PIN. So changing someone's
 * PIN, switching them off or removing them signs only them out; changing the
 * owner PIN signs everyone out. PINs never leave the server.
 */
export const POS_SESSION_COOKIE = "pos_session";
export const POS_SESSION_HOURS = 12;

export type PosRole = "owner" | "staff";

export interface PosPerson {
  /** "owner", or "staff-<Studio key>" */
  key: string;
  name: string;
  role: PosRole;
}

export interface PosStaffMember {
  key: string;
  name: string;
  pin: string;
  active: boolean;
}

export interface PosPeople {
  ownerPin: string;
  ownerName: string;
  staff: PosStaffMember[];
}

const OWNER_KEY = "owner";
const STAFF_PREFIX = "staff-";

const hmac = (secret: string, value: string) => crypto.createHmac("sha256", secret).update(value).digest("hex");

interface Account extends PosPerson {
  pin: string;
}

/** Everyone who can sign in right now. */
function accounts(people: PosPeople): Account[] {
  const list: Account[] = [];

  if (people.ownerPin) list.push({ key: OWNER_KEY, name: people.ownerName || "Owner", role: "owner", pin: people.ownerPin });
  for (const member of people.staff) {
    if (member.active && member.pin && member.key) {
      list.push({ key: `${STAFF_PREFIX}${member.key}`, name: member.name || "Staff", role: "staff", pin: member.pin });
    }
  }

  return list;
}

const person = ({ key, name, role }: Account): PosPerson => ({ key, name, role });

/** Who this PIN signs in, or "shared_pin" if two people have it (nobody gets in until one changes). */
export function findPersonByPin(given: unknown, people: PosPeople): PosPerson | "shared_pin" | null {
  const matches = accounts(people).filter((account) => pinMatches(given, account.pin));

  if (matches.length > 1) return "shared_pin";

  return matches[0] ? person(matches[0]) : null;
}

function signature(secret: string, exp: string, account: Account, ownerPin: string) {
  const fingerprint = hmac(secret, `pos-pin:${ownerPin}:${account.pin}`);

  return hmac(secret, `pos-session:${exp}:${account.key}:${fingerprint}`);
}

export function createSessionToken(who: PosPerson, people: PosPeople, secret: string, expiresAt: Date): string {
  const account = accounts(people).find((a) => a.key === who.key);

  if (!account) throw new Error("That person can't sign in");
  const exp = String(expiresAt.getTime());

  return `${exp}.${account.key}.${signature(secret, exp, account, people.ownerPin)}`;
}

/** Who is signed in with this cookie, as the Studio has them now; null if nobody. */
export function verifySessionToken(
  token: string | undefined,
  people: PosPeople,
  secret: string,
  now: Date,
): PosPerson | null {
  if (!token) return null;

  const [exp, key, sig, ...rest] = token.split(".");

  if (!exp || !key || !sig || rest.length > 0 || !/^\d+$/.test(exp)) return null;
  if (Number(exp) <= now.getTime()) return null;

  const account = accounts(people).find((a) => a.key === key);

  if (!account || !safeEqual(sig, signature(secret, exp, account, people.ownerPin))) return null;

  return person(account);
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
