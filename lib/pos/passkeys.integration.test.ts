import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb } from "@/test/db";
import {
  createInvite,
  devicePersonKey,
  finishRegistration,
  finishSignIn,
  INVITE_MINUTES,
  listDevices,
  passkeyIsActive,
  readInvite,
  relyingParty,
  removeDevice,
  startRegistration,
  startSignIn,
  type WebAuthnLib,
} from "@/lib/pos/passkeys";
import type { PosPeople, PosPerson } from "@/lib/pos/session";

const db = createTestDb();
let clock = new Date("2026-12-24T18:00:00Z");
const now = () => clock;
const later = (minutes: number) => {
  clock = new Date(clock.getTime() + minutes * 60_000);
};

const people: PosPeople = { ownerName: "Peter", staff: [{ key: "a1", name: "Sam", active: true }] };
const owner = { key: "owner", name: "Peter", role: "owner" as const };
const sam = { key: "staff-a1", name: "Sam", role: "staff" as const };
const rp = { rpID: "gsdesignresearch.com", origin: "https://gsdesignresearch.com" };

/** The phone's passkey, in memory: it signs whatever challenge it's given, if `ok`. */
function fakeWebAuthn() {
  let n = 0;

  return {
    generateRegistrationOptions: vi.fn(async (opts: Record<string, unknown>) => ({ ...opts, challenge: `reg-${++n}` })),
    verifyRegistrationResponse: vi.fn(async ({ response, expectedChallenge }: { response: any; expectedChallenge: string }) =>
      response.ok && response.challenge === expectedChallenge
        ? {
            verified: true,
            registrationInfo: {
              credential: { id: response.id, publicKey: new Uint8Array([1, 2, 3]), counter: 0, transports: ["internal"] },
            },
          }
        : { verified: false },
    ),
    generateAuthenticationOptions: vi.fn(async (opts: Record<string, unknown>) => ({ ...opts, challenge: `auth-${++n}` })),
    verifyAuthenticationResponse: vi.fn(
      async ({ response, expectedChallenge, credential }: { response: any; expectedChallenge: string; credential: any }) =>
        response.ok && response.challenge === expectedChallenge
          ? { verified: true, authenticationInfo: { newCounter: credential.counter + 1 } }
          : { verified: false },
    ),
  } as unknown as WebAuthnLib & Record<string, ReturnType<typeof vi.fn>>;
}

const deps = (webauthn: WebAuthnLib = fakeWebAuthn()) => ({ db, webauthn, now });

beforeEach(async () => {
  clock = new Date("2026-12-24T18:00:00Z");
  await resetDb(db);
});

afterAll(async () => {
  await db.$disconnect();
});

/** Owner invites, the phone creates its passkey: returns the new passkey's id. */
async function setUp(who: PosPerson = sam, credentialId = "cred-sam", webauthn = fakeWebAuthn()) {
  const { token } = await createInvite(db, { person: who, createdBy: "Peter", now: clock });
  const options = await startRegistration(deps(webauthn), { token, rp, people });
  const result = await finishRegistration(deps(webauthn), {
    token,
    rp,
    people,
    deviceLabel: "Sam's iPhone",
    response: { id: credentialId, ok: true, challenge: options.challenge } as never,
  });

  return { token, ...result, webauthn };
}

describe("where passkeys work", () => {
  it("only on our own site (or localhost while developing)", () => {
    expect(relyingParty("gsdesignresearch.com")).toEqual(rp);
    expect(relyingParty("www.gsdesignresearch.com")).toEqual({ rpID: "gsdesignresearch.com", origin: "https://www.gsdesignresearch.com" });
    expect(relyingParty("localhost:3000")).toEqual({ rpID: "localhost", origin: "http://localhost:3000" });
    expect(relyingParty("evil.example")).toBeNull();
    expect(relyingParty("gsdesignresearch.com.evil.example")).toBeNull();
    expect(relyingParty(null)).toBeNull();
  });
});

describe("owner invites a device", () => {
  it("makes a one-time link for that person that expires, storing only a fingerprint of it", async () => {
    const { token, expiresAt } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });

    expect(token).toMatch(/^[A-Za-z0-9_-]{40,}$/);
    expect(expiresAt.getTime()).toBe(clock.getTime() + INVITE_MINUTES * 60_000);
    const row = await db.posPasskeyInvite.findFirstOrThrow();

    expect(row.tokenHash).not.toContain(token);
    expect(row).toMatchObject({ personKey: "staff-a1", personName: "Sam", createdBy: "Peter", usedAt: null });
    expect(await readInvite(db, token, people, clock)).toMatchObject({ person: sam });
  });

  it("refuses a made-up, expired or already used link", async () => {
    await expect(readInvite(db, "made-up-token-made-up-token-made-up-token-xx", people, clock)).rejects.toMatchObject({
      code: "invite_invalid",
    });

    const { token } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });

    later(INVITE_MINUTES + 1);
    await expect(readInvite(db, token, people, clock)).rejects.toMatchObject({ code: "invite_invalid" });
  });

  it("refuses an invite for someone switched off in the Studio since", async () => {
    const { token } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });
    const samOff: PosPeople = { ...people, staff: [{ key: "a1", name: "Sam", active: false }] };

    await expect(readInvite(db, token, samOff, clock)).rejects.toMatchObject({ code: "invite_invalid" });
  });
});

describe("setting up a passkey from an invite", () => {
  it("asks the phone for a passkey that needs Face ID or a fingerprint, saved on the phone", async () => {
    const webauthn = fakeWebAuthn();
    const { token } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });

    await startRegistration(deps(webauthn), { token, rp, people });

    expect(webauthn.generateRegistrationOptions).toHaveBeenCalledWith(
      expect.objectContaining({
        rpID: "gsdesignresearch.com",
        userName: "Sam",
        attestationType: "none",
        authenticatorSelection: expect.objectContaining({ residentKey: "required", userVerification: "required" }),
      }),
    );
  });

  it("saves the passkey for that person and signs the phone in", async () => {
    const { person, passkeyId } = await setUp();

    expect(person).toEqual(sam);
    expect(await db.posPasskey.findUniqueOrThrow({ where: { id: passkeyId } })).toMatchObject({
      credentialId: "cred-sam",
      personKey: "staff-a1",
      personName: "Sam",
      deviceLabel: "Sam's iPhone",
      createdBy: "Peter",
      counter: 0,
      revokedAt: null,
    });
  });

  it("checks the phone answered this invite's own challenge, with the site's address", async () => {
    const { webauthn } = await setUp();

    expect(webauthn.verifyRegistrationResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        expectedChallenge: "reg-1",
        expectedOrigin: "https://gsdesignresearch.com",
        expectedRPID: "gsdesignresearch.com",
        requireUserVerification: true,
      }),
    );
  });

  it("works once: the same link can't add a second device", async () => {
    const { token, webauthn } = await setUp();

    await expect(startRegistration(deps(webauthn), { token, rp, people })).rejects.toMatchObject({ code: "invite_invalid" });
    expect(await db.posPasskey.count()).toBe(1);
  });

  it("saves nothing when the phone's answer doesn't check out", async () => {
    const webauthn = fakeWebAuthn();
    const { token } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });
    const options = await startRegistration(deps(webauthn), { token, rp, people });

    await expect(
      finishRegistration(deps(webauthn), {
        token,
        rp,
        people,
        deviceLabel: null,
        response: { id: "cred-x", ok: false, challenge: options.challenge } as never,
      }),
    ).rejects.toMatchObject({ code: "passkey_failed" });
    expect(await db.posPasskey.count()).toBe(0);
    // The link still works for another go
    expect(await readInvite(db, token, people, clock)).toBeTruthy();
  });

  it("needs the challenge to have been asked for first", async () => {
    const { token } = await createInvite(db, { person: sam, createdBy: "Peter", now: clock });

    await expect(
      finishRegistration(deps(), { token, rp, people, deviceLabel: null, response: { id: "c", ok: true, challenge: "x" } as never }),
    ).rejects.toMatchObject({ code: "invite_invalid" });
  });
});

describe("signing in with a passkey", () => {
  it("signs in whoever's passkey it is, and records its use", async () => {
    const { passkeyId, webauthn } = await setUp();

    later(60);
    const options = await startSignIn(deps(webauthn), { rp });

    expect(webauthn.generateAuthenticationOptions).toHaveBeenCalledWith(
      expect.objectContaining({ rpID: "gsdesignresearch.com", userVerification: "required" }),
    );
    const result = await finishSignIn(deps(webauthn), {
      rp,
      people,
      expectedChallenge: options.challenge,
      response: { id: "cred-sam", ok: true, challenge: options.challenge } as never,
    });

    expect(result).toEqual({ person: sam, passkeyId });
    expect(await db.posPasskey.findUniqueOrThrow({ where: { id: passkeyId } })).toMatchObject({ counter: 1, lastUsedAt: clock });
  });

  const signIn = async (webauthn: WebAuthnLib, id: string, ok = true, peopleNow = people) => {
    const options = await startSignIn(deps(webauthn), { rp });

    return finishSignIn(deps(webauthn), {
      rp,
      people: peopleNow,
      expectedChallenge: options.challenge,
      response: { id, ok, challenge: options.challenge } as never,
    });
  };

  it("refuses a passkey we don't know", async () => {
    await expect(signIn(fakeWebAuthn(), "cred-unknown")).rejects.toMatchObject({ code: "passkey_unknown" });
  });

  it("refuses a passkey whose answer doesn't check out", async () => {
    const { webauthn } = await setUp();

    await expect(signIn(webauthn, "cred-sam", false)).rejects.toMatchObject({ code: "passkey_failed" });
  });

  it("refuses a removed device", async () => {
    const { passkeyId, webauthn } = await setUp();

    await removeDevice(db, passkeyId, "Peter", clock);

    await expect(signIn(webauthn, "cred-sam")).rejects.toMatchObject({ code: "passkey_unknown" });
  });

  it("refuses someone switched off in the Studio", async () => {
    const { webauthn } = await setUp();
    const samOff: PosPeople = { ...people, staff: [{ key: "a1", name: "Sam", active: false }] };

    await expect(signIn(webauthn, "cred-sam", true, samOff)).rejects.toMatchObject({ code: "passkey_unknown" });
  });
});

describe("devices in Admin", () => {
  it("knows whose device it is, removed or not, so an admin can't touch the owner's", async () => {
    const { passkeyId } = await setUp(owner, "cred-owner");

    expect(await devicePersonKey(db, passkeyId)).toBe("owner");
    await removeDevice(db, passkeyId, "Peter", clock);
    expect(await devicePersonKey(db, passkeyId)).toBe("owner");
    expect(await devicePersonKey(db, "00000000-0000-0000-0000-000000000000")).toBeNull();
  });

  it("lists each person's devices, newest first, without removed ones", async () => {
    await setUp(owner, "cred-owner");
    later(1);
    const { passkeyId } = await setUp(sam, "cred-sam");
    later(1);
    const second = await setUp(sam, "cred-sam-2");

    await removeDevice(db, passkeyId, "Peter", clock);

    const list = await listDevices(db, people);

    expect(list.map((p) => [p.person.key, p.devices.length])).toEqual([
      ["owner", 1],
      ["staff-a1", 1],
    ]);
    expect(list[1].devices[0]).toMatchObject({ id: second.passkeyId, label: "Sam's iPhone" });
    expect(JSON.stringify(list)).not.toContain("publicKey");
  });

  it("still shows the devices of someone switched off in the Studio, marked as such", async () => {
    await setUp(sam, "cred-sam");
    const samOff: PosPeople = { ...people, staff: [{ key: "a1", name: "Sam", active: false }] };

    const list = await listDevices(db, samOff);

    expect(list.map((p) => [p.person.key, p.active, p.devices.length])).toEqual([
      ["owner", true, 0],
      ["staff-a1", false, 1],
    ]);
  });

  it("removing a device signs that phone out", async () => {
    const { passkeyId } = await setUp();

    expect(await passkeyIsActive(db, passkeyId, "staff-a1")).toBe(true);
    expect(await passkeyIsActive(db, passkeyId, "owner")).toBe(false);

    await removeDevice(db, passkeyId, "Peter", clock);

    expect(await passkeyIsActive(db, passkeyId, "staff-a1")).toBe(false);
    expect(await db.posPasskey.findUniqueOrThrow({ where: { id: passkeyId } })).toMatchObject({ revokedBy: "Peter" });
  });
});
