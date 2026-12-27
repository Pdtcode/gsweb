import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PosPerson } from "@/lib/pos/session";

const auth = vi.fn();
const inviteLink = vi.fn();
const listDevices = vi.fn();
const removeDevice = vi.fn();
const devicePersonKey = vi.fn();

vi.mock("@/lib/prismaClient", () => ({ prismaWrite: {} }));
vi.mock("@/lib/pos/http", () => ({
  requirePosManager: () => auth(),
  posErrorResponse: (error: unknown) => Response.json({ error: String(error) }, { status: 500 }),
}));
vi.mock("@/lib/pos/passkey-http", () => ({
  inviteLink: (...args: unknown[]) => inviteLink(...args),
}));
vi.mock("@/lib/pos/passkeys", () => ({
  listDevices: (...args: unknown[]) => listDevices(...args),
  removeDevice: (...args: unknown[]) => removeDevice(...args),
  devicePersonKey: (...args: unknown[]) => devicePersonKey(...args),
  relyingParty: () => ({ rpID: "x.test", origin: "https://x.test" }),
}));
vi.mock("@/lib/pos/settings", () => ({
  getPosSettings: async () => ({
    enabled: true,
    people: {
      ownerName: "Olive",
      staff: [
        { key: "a1", name: "Jamie", active: true, role: "staff" },
        { key: "c3", name: "Pat", active: true, role: "manager" },
        { key: "e5", name: "Ana", active: true, role: "admin" },
      ],
    },
  }),
}));

const route = await import("./route");

const owner: PosPerson = { key: "owner", name: "Olive", role: "owner" };
const pat: PosPerson = { key: "staff-c3", name: "Pat", role: "manager" };
const ana: PosPerson = { key: "staff-e5", name: "Ana", role: "admin" };
const signedIn = (person: PosPerson) => auth.mockResolvedValue({ person, passkeyId: "mine", denied: null });

const post = (body: unknown) =>
  route.POST(
    new Request("https://x.test/api/pos/passkey/devices", {
      method: "POST",
      headers: { "Content-Type": "application/json", host: "x.test" },
      body: JSON.stringify(body),
    }),
  );

const entry = (key: string, role: PosPerson["role"]) => ({
  person: { key, name: key, role },
  active: true,
  devices: [],
});

beforeEach(() => {
  auth.mockReset();
  inviteLink.mockReset().mockResolvedValue({
    url: "https://x.test/pos/setup#c",
    qr: "data:x",
    expiresAt: new Date(),
  });
  listDevices
    .mockReset()
    .mockResolvedValue([
      entry("owner", "owner"),
      entry("staff-a1", "staff"),
      entry("staff-c3", "manager"),
      entry("staff-e5", "admin"),
    ]);
  removeDevice.mockReset().mockResolvedValue(undefined);
  devicePersonKey.mockReset();
});

describe("POS Admin → Devices for a manager", () => {
  it("marks which people's phones they may change: staff and their own", async () => {
    signedIn(pat);
    const body = await (await route.GET()).json();
    const manageable = Object.fromEntries(body.people.map((p: any) => [p.person.key, p.manageable]));

    expect(manageable).toEqual({
      owner: false,
      "staff-a1": true,
      "staff-c3": true,
      "staff-e5": false,
    });
  });

  it("can't invite a phone for the owner or another admin", async () => {
    signedIn(pat);

    for (const key of ["owner", "staff-e5"]) {
      const res = await post({ invite: key });

      expect(res.status).toBe(403);
    }
    expect(inviteLink).not.toHaveBeenCalled();
  });

  it("can invite for staff and for themselves", async () => {
    signedIn(pat);

    expect((await post({ invite: "staff-a1" })).status).toBe(200);
    expect((await post({ invite: "staff-c3" })).status).toBe(200);
  });

  it("can't remove the owner's or another admin's phone", async () => {
    signedIn(pat);

    for (const key of ["owner", "staff-e5"]) {
      devicePersonKey.mockResolvedValue(key);
      expect((await post({ remove: "p1" })).status).toBe(403);
    }
    expect(removeDevice).not.toHaveBeenCalled();
  });

  it("can remove a staff phone or one of their own", async () => {
    signedIn(pat);

    for (const key of ["staff-a1", "staff-c3"]) {
      devicePersonKey.mockResolvedValue(key);
      expect((await post({ remove: "p1" })).status).toBe(200);
    }
    expect(removeDevice).toHaveBeenCalledTimes(2);
  });

  it("gets a not-found for a device that doesn't exist", async () => {
    signedIn(pat);
    devicePersonKey.mockResolvedValue(null);

    expect((await post({ remove: "nope" })).status).toBe(404);
    expect(removeDevice).not.toHaveBeenCalled();
  });
});

describe("POS Admin → Devices for the owner and admins", () => {
  it.each([["owner", owner], ["an admin", ana]])("%s can change anyone's phones", async (_label, who) => {
    signedIn(who);
    const body = await (await route.GET()).json();

    expect(body.people.every((p: any) => p.manageable)).toBe(true);
    expect((await post({ invite: "owner" })).status).toBe(200);
    devicePersonKey.mockResolvedValue("owner");
    expect((await post({ remove: "p1" })).status).toBe(200);
  });
});
