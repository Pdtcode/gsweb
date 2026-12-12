"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * The POS screen (/pos): sign in with the POS PIN, build a sale, charge it in
 * the Stripe Dashboard app, then Mark paid or Cancel. Stock is held on the
 * server from "Charge" until one of those (or the hold expires).
 * See docs/pos-plan.md, "Interim card payments".
 */

interface Variant {
  variantId: string;
  sku: string;
  size: string;
  color: string | null;
  available: number;
}

interface Product {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  priceCents: number;
  variants: Variant[];
}

interface CartLine {
  variantId: string;
  productName: string;
  label: string;
  priceCents: number;
  quantity: number;
  available: number;
}

interface Sale {
  orderId: string;
  orderNumber: string;
  status: string;
  totalCents: number;
  holdExpiresAt: string | null;
}

interface PaymentOption {
  id: string;
  amount: number;
  created: number;
  cardBrand?: string | null;
  last4?: string | null;
}

type Screen =
  | { name: "loading" }
  | { name: "disabled"; message: string }
  | { name: "login" }
  | { name: "sell" }
  | { name: "charging"; sale: Sale }
  | { name: "paid"; sale: Sale; transferError?: string };

const ACTIVE_SALE_KEY = "pos-active-sale";
const SERVICE_FEE_RATE = 0.05;

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

function variantLabel(variant: Variant) {
  if (variant.size === "Default" && !variant.color) return "";

  return [variant.color, variant.size === "Default" ? null : variant.size].filter(Boolean).join(" / ");
}

async function api<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; body: T & { error?: string; code?: string } }> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    cache: "no-store",
  });
  const body = await res.json().catch(() => ({}));

  return { ok: res.ok, status: res.status, body };
}

export function PosApp() {
  const [screen, setScreen] = useState<Screen>({ name: "loading" });
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadCatalog = useCallback(async () => {
    const res = await api<{ products: Product[] }>("/api/pos/catalog");

    if (res.status === 401) return setScreen({ name: "login" });
    if (res.status === 403) return setScreen({ name: "disabled", message: res.body.error || "The POS is switched off" });
    if (!res.ok) return setError(res.body.error || "Couldn't load products");

    setProducts(res.body.products);

    return true;
  }, []);

  // On open: resume a sale that was waiting for payment, else show the till
  useEffect(() => {
    (async () => {
      const ok = await loadCatalog();

      if (ok !== true) return;

      const activeId = localStorage.getItem(ACTIVE_SALE_KEY);

      if (activeId) {
        const res = await api<Sale>(`/api/pos/sale/${activeId}`);

        if (res.ok && res.body.status === "PENDING") return setScreen({ name: "charging", sale: res.body });
        localStorage.removeItem(ACTIVE_SALE_KEY);
      }
      setScreen({ name: "sell" });
    })();
  }, [loadCatalog]);

  const login = async (pin: string) => {
    setBusy(true);
    setError(null);
    const res = await api("/api/pos/login", { method: "POST", body: JSON.stringify({ pin }) });

    setBusy(false);
    if (!res.ok) return setError(res.body.error || "Couldn't sign in");
    if ((await loadCatalog()) === true) setScreen({ name: "sell" });
  };

  const logout = async () => {
    await api("/api/pos/logout", { method: "POST" });
    setCart([]);
    setScreen({ name: "login" });
  };

  const charge = async () => {
    setBusy(true);
    setError(null);
    const res = await api<Sale & { orderId: string }>("/api/pos/sale", {
      method: "POST",
      body: JSON.stringify({ lines: cart.map((line) => ({ variantId: line.variantId, quantity: line.quantity })) }),
    });

    setBusy(false);
    if (res.status === 401) return setScreen({ name: "login" });
    if (!res.ok) {
      await loadCatalog();

      return setError(res.body.error || "Couldn't start the sale");
    }

    localStorage.setItem(ACTIVE_SALE_KEY, res.body.orderId);
    setScreen({ name: "charging", sale: { ...res.body, status: "PENDING" } });
  };

  const finishSale = async (next: Screen) => {
    localStorage.removeItem(ACTIVE_SALE_KEY);
    setCart([]);
    setError(null);
    await loadCatalog();
    setScreen(next);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <h1 className="text-lg font-semibold">GS POS</h1>
        {screen.name === "sell" && (
          <button className="text-sm underline" type="button" onClick={logout}>
            Sign out
          </button>
        )}
      </header>

      {error && (
        <p className="mx-4 mt-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800 dark:bg-red-950 dark:text-red-200" role="alert">
          {error}
        </p>
      )}

      {screen.name === "loading" && <p className="p-6 text-center">Loading…</p>}
      {screen.name === "disabled" && <p className="p-6 text-center">{screen.message}</p>}
      {screen.name === "login" && <LoginScreen busy={busy} onSubmit={login} />}
      {screen.name === "sell" && (
        <SellScreen busy={busy} cart={cart} products={products} setCart={setCart} onCharge={charge} />
      )}
      {screen.name === "charging" && (
        <ChargingScreen
          sale={screen.sale}
          onCancelled={() => finishSale({ name: "sell" })}
          onError={setError}
          onPaid={(transferError) => finishSale({ name: "paid", sale: screen.sale, transferError })}
          onSignedOut={() => setScreen({ name: "login" })}
        />
      )}
      {screen.name === "paid" && (
        <PaidScreen sale={screen.sale} transferError={screen.transferError} onNext={() => setScreen({ name: "sell" })} />
      )}
    </div>
  );
}

function LoginScreen({ busy, onSubmit }: { busy: boolean; onSubmit: (pin: string) => void }) {
  const [pin, setPin] = useState("");

  return (
    <form
      className="mx-auto mt-16 flex max-w-xs flex-col gap-4 px-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(pin);
      }}
    >
      <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="pos-pin">
        POS PIN
        <input
          autoComplete="off"
          className="rounded-lg border border-neutral-300 bg-white px-4 py-3 text-center text-2xl tracking-widest dark:border-neutral-700 dark:bg-neutral-900"
          id="pos-pin"
          inputMode="numeric"
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
        />
      </label>
      <button
        className="rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"
        disabled={busy || pin.length < 4}
        type="submit"
      >
        {busy ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

function SellScreen({
  products,
  cart,
  setCart,
  busy,
  onCharge,
}: {
  products: Product[];
  cart: CartLine[];
  setCart: React.Dispatch<React.SetStateAction<CartLine[]>>;
  busy: boolean;
  onCharge: () => void;
}) {
  const [query, setQuery] = useState("");
  const [picking, setPicking] = useState<Product | null>(null);

  const shown = useMemo(
    () => products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())),
    [products, query],
  );

  const inCart = (variantId: string) => cart.find((line) => line.variantId === variantId)?.quantity ?? 0;

  const add = (product: Product, variant: Variant) => {
    setPicking(null);
    if (inCart(variant.variantId) >= variant.available) return;

    setCart((lines) => {
      const existing = lines.find((line) => line.variantId === variant.variantId);

      if (existing) {
        return lines.map((line) => (line === existing ? { ...line, quantity: line.quantity + 1 } : line));
      }

      return [
        ...lines,
        {
          variantId: variant.variantId,
          productName: product.name,
          label: variantLabel(variant),
          priceCents: product.priceCents,
          quantity: 1,
          available: variant.available,
        },
      ];
    });
  };

  const change = (variantId: string, delta: number) =>
    setCart((lines) =>
      lines
        .map((line) =>
          line.variantId === variantId
            ? { ...line, quantity: Math.min(line.available, line.quantity + delta) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );

  const subtotal = cart.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  const fee = Math.round(subtotal * SERVICE_FEE_RATE);

  return (
    <div className="flex flex-col gap-4 p-4 md:flex-row">
      <section className="flex-1">
        <label className="sr-only" htmlFor="pos-search">
          Search products
        </label>
        <input
          className="mb-3 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900"
          id="pos-search"
          placeholder="Search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {shown.map((product) => {
            const total = product.variants.reduce((sum, v) => sum + v.available, 0);

            return (
              <li key={product.productId}>
                <button
                  className="flex w-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white text-left disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900"
                  disabled={total === 0}
                  type="button"
                  onClick={() =>
                    product.variants.length === 1 ? add(product, product.variants[0]) : setPicking(product)
                  }
                >
                  {product.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="aspect-square w-full object-cover" src={product.image} />
                  )}
                  <span className="px-2 pt-2 text-sm font-medium">{product.name}</span>
                  <span className="px-2 pb-2 text-xs text-neutral-500">
                    {money(product.priceCents)} · {total === 0 ? "sold out" : `${total} left`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <aside className="md:w-80">
        <h2 className="mb-2 font-semibold">Sale</h2>
        {cart.length === 0 ? (
          <p className="text-sm text-neutral-500">Tap a product to add it.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cart.map((line) => (
              <li key={line.variantId} className="flex items-center justify-between gap-2 text-sm">
                <span className="flex-1">
                  {line.productName}
                  {line.label && <span className="text-neutral-500"> · {line.label}</span>}
                </span>
                <button
                  aria-label={`One fewer ${line.productName}`}
                  className="h-8 w-8 rounded border border-neutral-300 dark:border-neutral-700"
                  type="button"
                  onClick={() => change(line.variantId, -1)}
                >
                  −
                </button>
                <span className="w-5 text-center">{line.quantity}</span>
                <button
                  aria-label={`One more ${line.productName}`}
                  className="h-8 w-8 rounded border border-neutral-300 disabled:opacity-40 dark:border-neutral-700"
                  disabled={line.quantity >= line.available}
                  type="button"
                  onClick={() => change(line.variantId, 1)}
                >
                  +
                </button>
                <span className="w-16 text-right">{money(line.priceCents * line.quantity)}</span>
              </li>
            ))}
          </ul>
        )}
        <dl className="mt-4 space-y-1 border-t border-neutral-200 pt-3 text-sm dark:border-neutral-800">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Service fee (5%)</dt>
            <dd>{money(fee)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd>{money(subtotal + fee)}</dd>
          </div>
        </dl>
        <button
          className="mt-4 w-full rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          disabled={busy || cart.length === 0}
          type="button"
          onClick={onCharge}
        >
          {busy ? "Holding stock…" : "Charge in Stripe app"}
        </button>
      </aside>

      {picking && (
        <div aria-modal="true" className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" role="dialog">
          <div className="w-full max-w-sm rounded-t-xl bg-white p-4 dark:bg-neutral-900 sm:rounded-xl">
            <h3 className="mb-3 font-semibold">{picking.name}</h3>
            <ul className="grid grid-cols-2 gap-2">
              {picking.variants.map((variant) => {
                const left = variant.available - inCart(variant.variantId);

                return (
                  <li key={variant.variantId}>
                    <button
                      className="w-full rounded-lg border border-neutral-300 px-3 py-3 text-sm disabled:opacity-40 dark:border-neutral-700"
                      disabled={left <= 0}
                      type="button"
                      onClick={() => add(picking, variant)}
                    >
                      {variantLabel(variant) || variant.sku}
                      <span className="block text-xs text-neutral-500">{left <= 0 ? "none left" : `${left} left`}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <button className="mt-3 w-full py-2 text-sm underline" type="button" onClick={() => setPicking(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ChargingScreen({
  sale,
  onPaid,
  onCancelled,
  onError,
  onSignedOut,
}: {
  sale: Sale;
  onPaid: (transferError?: string) => void;
  onCancelled: () => void;
  onError: (message: string | null) => void;
  onSignedOut: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [options, setOptions] = useState<PaymentOption[] | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);

    return () => clearInterval(timer);
  }, []);

  const msLeft = sale.holdExpiresAt ? new Date(sale.holdExpiresAt).getTime() - now : 0;
  const holdText =
    msLeft > 0
      ? `Stock held for ${Math.floor(msLeft / 60_000)}:${String(Math.floor((msLeft % 60_000) / 1000)).padStart(2, "0")}`
      : "Hold expired: if the customer paid, still press Mark paid";

  const markPaid = async (paymentIntentId?: string) => {
    setBusy(true);
    setNotice(null);
    onError(null);
    const res = await api<{ status: string; options?: PaymentOption[]; transferError?: string }>(
      `/api/pos/sale/${sale.orderId}/mark-paid`,
      { method: "POST", body: JSON.stringify(paymentIntentId ? { paymentIntentId } : {}) },
    );

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't check the payment");
    if (res.body.status === "paid") return onPaid(res.body.transferError);
    if (res.body.status === "choose") return setOptions(res.body.options ?? []);
    setNotice(`No ${money(sale.totalCents)} Tap to Pay payment found yet. Check the Stripe app, then try again.`);
  };

  const cancel = async () => {
    setBusy(true);
    onError(null);
    const res = await api(`/api/pos/sale/${sale.orderId}/cancel`, { method: "POST" });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't cancel");
    onCancelled();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 p-6 text-center">
      <p className="text-sm text-neutral-500">{sale.orderNumber}</p>
      <p className="text-5xl font-bold">{money(sale.totalCents)}</p>
      <ol className="space-y-1 text-left text-sm">
        <li>1. Open the Stripe app and charge exactly {money(sale.totalCents)} with Tap to Pay.</li>
        <li>2. When the Stripe app says it succeeded, press Mark paid.</li>
      </ol>
      <p className={`text-sm ${msLeft > 0 ? "text-neutral-500" : "text-amber-600"}`}>{holdText}</p>
      {notice && <p className="rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">{notice}</p>}

      {options ? (
        <div className="text-left">
          <p className="mb-2 text-sm font-medium">More than one payment matches. Which card did this customer use?</p>
          <ul className="flex flex-col gap-2">
            {options.map((option) => (
              <li key={option.id}>
                <button
                  className="w-full rounded-lg border border-neutral-300 px-3 py-3 text-left text-sm dark:border-neutral-700"
                  disabled={busy}
                  type="button"
                  onClick={() => markPaid(option.id)}
                >
                  {(option.cardBrand || "card").toUpperCase()} ···· {option.last4 || "????"} at{" "}
                  {new Date(option.created * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <button
          className="rounded-lg bg-green-700 py-4 text-lg font-semibold text-white disabled:opacity-50"
          disabled={busy}
          type="button"
          onClick={() => markPaid()}
        >
          {busy ? "Checking Stripe…" : "Mark paid"}
        </button>
      )}
      <button className="py-2 text-sm underline disabled:opacity-50" disabled={busy} type="button" onClick={cancel}>
        Cancel sale (releases the stock)
      </button>
    </div>
  );
}

function PaidScreen({ sale, transferError, onNext }: { sale: Sale; transferError?: string; onNext: () => void }) {
  const [problem, setProblem] = useState(transferError);
  const [busy, setBusy] = useState(false);

  // Mark paid again on a paid sale only retries the client's transfer
  const retry = async () => {
    setBusy(true);
    const res = await api<{ transferError?: string }>(`/api/pos/sale/${sale.orderId}/mark-paid`, {
      method: "POST",
      body: "{}",
    });

    setBusy(false);
    setProblem(res.ok ? res.body.transferError : res.body.error || "Retry failed");
  };

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 p-6 text-center">
      <p className="text-5xl font-bold text-green-700">Paid ✓</p>
      <p className="text-2xl">{money(sale.totalCents)}</p>
      <p className="text-sm text-neutral-500">{sale.orderNumber}</p>
      {problem && (
        <div className="rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          <p>The sale is recorded, but sending the client&apos;s share failed ({problem}).</p>
          <button className="mt-2 underline disabled:opacity-50" disabled={busy} type="button" onClick={retry}>
            {busy ? "Retrying…" : "Retry sending"}
          </button>
        </div>
      )}
      <button
        className="rounded-lg bg-neutral-900 py-3 font-semibold text-white dark:bg-white dark:text-neutral-900"
        type="button"
        onClick={onNext}
      >
        New sale
      </button>
    </div>
  );
}
