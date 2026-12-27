"use client";

import { startRegistration } from "@simplewebauthn/browser";
import { useEffect, useState } from "react";

/**
 * /pos/setup#<invite code>: the phone creates its POS passkey (Face ID or a
 * fingerprint), then goes to the till signed in. lib/pos/passkeys.ts.
 */
type State =
  | { name: "checking" }
  | { name: "ready"; who: string; role: "owner" | "admin" | "manager" | "staff"; creating: boolean }
  | { name: "invalid"; message: string };

const post = async (path: string, body: unknown) => {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  return { ok: res.ok, body: await res.json().catch(() => ({})) };
};

const guessDevice = () => {
  const ua = navigator.userAgent;

  if (/iPad/.test(ua)) return "iPad";
  if (/iPhone/.test(ua)) return "iPhone";
  if (/Android/.test(ua)) return "Android phone";
  if (/Macintosh/.test(ua)) return "Mac";
  if (/Windows/.test(ua)) return "Windows PC";

  return "";
};

export function PasskeySetup() {
  const [token, setToken] = useState("");
  const [state, setState] = useState<State>({ name: "checking" });
  const [label, setLabel] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = window.location.hash.slice(1);

    // Out of the address bar and history, so it isn't left on the phone
    window.history.replaceState(null, "", window.location.pathname);
    setToken(code);
    (async () => {
      const res = await post("/api/pos/passkey/invite", { token: code });

      if (!res.ok) return setState({ name: "invalid", message: res.body.error || "This invite doesn't work." });
      setState({ name: "ready", who: res.body.name, role: res.body.role, creating: false });
      const device = guessDevice();

      setLabel(device ? `${res.body.name}'s ${device}` : "");
    })();
  }, []);

  const create = async () => {
    setError(null);
    const creating = (on: boolean) => setState((s) => (s.name === "ready" ? { ...s, creating: on } : s));
    const restore = () => creating(false);

    creating(true);

    try {
      const start = await post("/api/pos/passkey/register/options", { token });

      if (!start.ok) return setState({ name: "invalid", message: start.body.error || "This invite doesn't work." });
      const answer = await startRegistration({ optionsJSON: start.body.options });
      const done = await post("/api/pos/passkey/register/verify", { token, response: answer, deviceLabel: label });

      if (!done.ok) {
        setError(done.body.error || "The passkey couldn't be set up. Try again.");
        return restore();
      }
      window.location.assign("/pos");
    } catch (err) {
      setError(
        err instanceof Error && err.name === "InvalidStateError"
          ? "This phone already has a POS passkey for this person. Go to the POS and sign in."
          : "Setup was cancelled. Tap Create passkey to try again.",
      );
      restore();
    }
  };

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold">GS POS</h1>
      {state.name === "checking" && <p className="text-neutral-500">Checking the invite…</p>}
      {state.name === "invalid" && (
        <p className="rounded-md bg-red-100 px-3 py-2 text-red-800" role="alert">
          {state.message}
        </p>
      )}
      {state.name === "ready" && (
        <>
          <p>
              Set up POS sign-in for <strong>{state.who}</strong>
            {state.role === "staff" ? "" : ` (${state.role})`} on this phone.
          </p>
          <p className="text-sm text-neutral-500">
            Your phone saves a passkey and asks for Face ID or your fingerprint. After that you sign in to the POS with it, no PIN.
          </p>
          <label className="flex flex-col gap-1 text-left text-sm font-medium" htmlFor="device-label">
            Name this device
            <input
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900"
              id="device-label"
              maxLength={60}
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </label>
          {error && (
            <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}
          <button
            className="rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"
            disabled={state.creating}
            type="button"
            onClick={create}
          >
            {state.creating ? "Waiting for Face ID…" : "Create passkey"}
          </button>
        </>
      )}
    </main>
  );
}
