import crypto from "crypto";

import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb } from "@/test/db";
import { createInvite, finishRegistration, finishSignIn, startRegistration, startSignIn } from "@/lib/pos/passkeys";
import type { PosPeople } from "@/lib/pos/session";

/**
 * The whole passkey flow through the real @simplewebauthn/server checks, with a
 * software authenticator (an ES256 key in memory) standing in for the phone.
 */
const db = createTestDb();
const people: PosPeople = { ownerName: "Peter", staff: [] };
const owner = { key: "owner", name: "Peter", role: "owner" as const };
const rp = { rpID: "gsdesignresearch.com", origin: "https://gsdesignresearch.com" };

// --- a minimal CBOR encoder (ints, byte/text strings, maps) ---
function head(major: number, n: number): Buffer {
  if (n < 24) return Buffer.from([(major << 5) | n]);
  if (n < 256) return Buffer.from([(major << 5) | 24, n]);
  const b = Buffer.alloc(3);

  b[0] = (major << 5) | 25;
  b.writeUInt16BE(n, 1);

  return b;
}
type Cbor = number | string | Buffer | Map<Cbor, Cbor>;
function cbor(value: Cbor): Buffer {
  if (typeof value === "number") return value >= 0 ? head(0, value) : head(1, -1 - value);
  if (typeof value === "string") return Buffer.concat([head(3, Buffer.byteLength(value)), Buffer.from(value)]);
  if (Buffer.isBuffer(value)) return Buffer.concat([head(2, value.length), value]);

  return Buffer.concat([head(5, value.size), ...[...value].flatMap(([k, v]) => [cbor(k), cbor(v)])]);
}

const b64u = (b: Buffer) => b.toString("base64url");
const sha256 = (b: Buffer | string) => crypto.createHash("sha256").update(b).digest();

/** A phone: one passkey, for one site, that counts its uses. */
function softAuthenticator(site = rp) {
  const { privateKey, publicKey } = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
  const jwk = publicKey.export({ format: "jwk" }) as { x: string; y: string };
  const credId = crypto.randomBytes(16);
  let counter = 0;
  const clientData = (type: string, challenge: string) =>
    Buffer.from(JSON.stringify({ type, challenge, origin: site.origin, crossOrigin: false }));
  const counterBytes = () => {
    const b = Buffer.alloc(4);

    b.writeUInt32BE(counter);

    return b;
  };

  return {
    create(challenge: string) {
      const cose = cbor(
        new Map<Cbor, Cbor>([
          [1, 2],
          [3, -7],
          [-1, 1],
          [-2, Buffer.from(jwk.x, "base64url")],
          [-3, Buffer.from(jwk.y, "base64url")],
        ]),
      );
      const credLen = Buffer.alloc(2);

      credLen.writeUInt16BE(credId.length);
      const authData = Buffer.concat([sha256(site.rpID), Buffer.from([0x45]), counterBytes(), Buffer.alloc(16), credLen, credId, cose]);
      const attestationObject = cbor(
        new Map<Cbor, Cbor>([
          ["fmt", "none"],
          ["attStmt", new Map()],
          ["authData", authData],
        ]),
      );

      return {
        id: b64u(credId),
        rawId: b64u(credId),
        type: "public-key" as const,
        response: {
          clientDataJSON: b64u(clientData("webauthn.create", challenge)),
          attestationObject: b64u(attestationObject),
          transports: ["internal" as const],
        },
        clientExtensionResults: {},
      };
    },
    get(challenge: string, { userVerified = true } = {}) {
      counter += 1;
      const authData = Buffer.concat([sha256(site.rpID), Buffer.from([userVerified ? 0x05 : 0x01]), counterBytes()]);
      const cd = clientData("webauthn.get", challenge);
      const signature = crypto.sign("sha256", Buffer.concat([authData, sha256(cd)]), privateKey);

      return {
        id: b64u(credId),
        rawId: b64u(credId),
        type: "public-key" as const,
        response: {
          clientDataJSON: b64u(cd),
          authenticatorData: b64u(authData),
          signature: b64u(signature),
          userHandle: b64u(Buffer.from("owner")),
        },
        clientExtensionResults: {},
      };
    },
  };
}

beforeEach(async () => {
  await resetDb(db);
});

afterAll(async () => {
  await db.$disconnect();
});

async function register(phone = softAuthenticator()) {
  const { token } = await createInvite(db, { person: owner, createdBy: null, now: new Date() });
  const options = await startRegistration({ db }, { token, rp, people });

  return finishRegistration({ db }, { token, rp, people, deviceLabel: "Test phone", response: phone.create(options.challenge) });
}

describe("passkeys, with the real WebAuthn checks", () => {
  it("sets up a passkey and signs in with it, counting each use", async () => {
    const phone = softAuthenticator();
    const { passkeyId } = await register(phone);

    for (const expected of [1, 2]) {
      const options = await startSignIn({ db }, { rp });
      const result = await finishSignIn(
        { db },
        { rp, people, expectedChallenge: options.challenge, response: phone.get(options.challenge) },
      );

      expect(result).toEqual({ person: owner, passkeyId });
      expect((await db.posPasskey.findUniqueOrThrow({ where: { id: passkeyId } })).counter).toBe(expected);
    }
  });

  it("refuses an answer to a different challenge (a replayed sign-in)", async () => {
    const phone = softAuthenticator();

    await register(phone);
    const old = await startSignIn({ db }, { rp });
    const fresh = await startSignIn({ db }, { rp });

    await expect(
      finishSignIn({ db }, { rp, people, expectedChallenge: fresh.challenge, response: phone.get(old.challenge) }),
    ).rejects.toMatchObject({ code: "passkey_failed" });
  });

  it("refuses a sign-in without Face ID or a fingerprint", async () => {
    const phone = softAuthenticator();

    await register(phone);
    const options = await startSignIn({ db }, { rp });

    await expect(
      finishSignIn(
        { db },
        { rp, people, expectedChallenge: options.challenge, response: phone.get(options.challenge, { userVerified: false }) },
      ),
    ).rejects.toMatchObject({ code: "passkey_failed" });
  });

  it("refuses a passkey made for another site (phishing)", async () => {
    const { token } = await createInvite(db, { person: owner, createdBy: null, now: new Date() });
    const options = await startRegistration({ db }, { token, rp, people });
    const fake = softAuthenticator({ rpID: "gsdesignresearch.co", origin: "https://gsdesignresearch.co" });

    await expect(
      finishRegistration({ db }, { token, rp, people, deviceLabel: null, response: fake.create(options.challenge) }),
    ).rejects.toMatchObject({ code: "passkey_failed" });
    expect(await db.posPasskey.count()).toBe(0);
  });
});
