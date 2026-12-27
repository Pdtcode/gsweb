"use client";

import { startAuthentication } from "@simplewebauthn/browser";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { chooseDiscount, type PosDiscount } from "@/lib/pos/discounts";

/**
 * The POS screen (/pos): sign in with a passkey (set up from an owner invite
 * at /pos/setup), build a sale, charge it on
 * a Stripe card reader (WisePOS E / S700) or show a QR code the customer scans
 * to pay on their own phone (paid is detected by itself for both), or in the
 * Stripe Dashboard app (then Mark paid or Cancel; hidden for now). Stock is held on the
 * server from "Charge" until one of those (or the hold expires). History lists
 * past sales, where a paid sale can be refunded.
 * See docs/pos-plan.md, "Interim card payments".
 */

interface Variant {
  variantId: string;
  sku: string;
  size: string;
  color: string | null;
  /** The colorway's photo, from Sanity (null: use the product's) */
  image?: string | null;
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
  slug: string;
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
  paymentMethod?: string | null;
  /** A reader sale that starts with the customer reviewing the order on the reader */
  review?: boolean;
  /** A cash sale: what to hand back, worked out on this screen */
  changeCents?: number;
}

type PayBy = "qr" | "reader" | "cash" | "stripe_app";

interface Reader {
  id: string;
  label: string | null;
  status: "online" | "offline" | null;
  deviceType: string;
}

interface PosPerson {
  key: string;
  name: string;
  role: "owner" | "admin" | "manager" | "staff";
}

interface SaleRecord extends Sale {
  serviceFeeCents: number;
  paymentIntentId: string | null;
  transferId: string | null;
  refundedAt: string | null;
  soldBy: string | null;
  receiptEmail: string | null;
  discountCents: number;
  discountName: string | null;
  createdAt: string;
  items: Array<{ name: string; sku: string; size: string | null; color: string | null; quantity: number; priceCents: number }>;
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
  | { name: "qr"; sale: Sale; qrDataUrl?: string }
  | { name: "reader"; sale: Sale }
  | { name: "history" }
  | { name: "admin" }
  | { name: "paid"; sale: Sale; transferError?: string };

const ACTIVE_SALE_KEY = "pos-active-sale";
// The card reader this device charges on, remembered per device
const READER_KEY = "pos-reader-id";
const SERVICE_FEE_RATE = 0.05;

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

// The screen that waits for an unpaid sale's payment
function payScreen(sale: Sale): Screen {
  if (sale.paymentMethod === "qr") return { name: "qr", sale };
  if (sale.paymentMethod === "reader") return { name: "reader", sale };

  return { name: "charging", sale };
}

/**
 * The picker's rows: one per color (with its photo), sizes in each, when a
 * product comes in more than one color; otherwise a single row.
 */
function colorways(product: Product) {
  const colors = [...new Set(product.variants.map((v) => v.color?.trim() || null))];

  if (colors.length < 2) return [{ color: null, image: null, variants: product.variants }];

  return colors.map((color) => {
    const variants = product.variants.filter((v) => (v.color?.trim() || null) === color);

    return { color, image: variants.find((v) => v.image)?.image ?? null, variants };
  });
}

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
  // Who is signed in; staff can sell; the owner and admins can also refund and use Admin
  const [me, setMe] = useState<PosPerson | null>(null);
  // Stable, so screens that load data on these don't reload on every redraw
  const toLogin = useCallback(() => setScreen({ name: "login" }), []);

  const loadCatalog = useCallback(async () => {
    const res = await api<{ products: Product[] }>("/api/pos/catalog");

    if (res.status === 401) return setScreen({ name: "login" });
    if (res.status === 403) return setScreen({ name: "disabled", message: res.body.error || "The POS is switched off" });
    if (!res.ok) return setError(res.body.error || "Couldn't load products");

    setProducts(res.body.products);

    return true;
  }, []);

  // On open: resume a sale that was waiting for payment, else show the till.
  // The three requests go out together rather than one after another.
  useEffect(() => {
    (async () => {
      const activeId = localStorage.getItem(ACTIVE_SALE_KEY);
      const [ok, who, active] = await Promise.all([
        loadCatalog(),
        api<{ person: PosPerson }>("/api/pos/me"),
        activeId ? api<Sale>(`/api/pos/sale/${activeId}`) : null,
      ]);

      if (ok !== true) return;
      if (who.ok) setMe(who.body.person);
      if (active?.ok && active.body.status === "PENDING") return setScreen(payScreen(active.body));
      if (activeId) localStorage.removeItem(ACTIVE_SALE_KEY);
      setScreen({ name: "sell" });
    })();
  }, [loadCatalog]);

  const login = async () => {
    setBusy(true);
    setError(null);
    try {
      const start = await api<{ options: Parameters<typeof startAuthentication>[0]["optionsJSON"] }>(
        "/api/pos/passkey/signin/options",
        { method: "POST" },
      );

      if (!start.ok) return setError(start.body.error || "Couldn't sign in");
      // The phone asks for Face ID or a fingerprint and offers its POS passkey
      const answer = await startAuthentication({ optionsJSON: start.body.options });
      const res = await api<{ person: PosPerson }>("/api/pos/passkey/signin/verify", {
        method: "POST",
        body: JSON.stringify({ response: answer }),
      });

      if (!res.ok) return setError(res.body.error || "Couldn't sign in");
      setMe(res.body.person);
      if ((await loadCatalog()) === true) setScreen({ name: "sell" });
    } catch (err) {
      // Cancelled at the Face ID prompt, or no POS passkey on this phone
      setError(
        err instanceof Error && err.name === "NotAllowedError"
          ? "Sign-in was cancelled, or this phone has no POS passkey. New phone? Ask the owner or a manager for an invite."
          : "Couldn't use a passkey on this device. Try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await api("/api/pos/logout", { method: "POST" });
    setMe(null);
    setCart([]);
    setScreen({ name: "login" });
  };

  const charge = async (
    payBy: PayBy,
    {
      readerId,
      discountId,
      review,
      tenderedCents,
    }: { readerId?: string; discountId?: string | null; review?: boolean; tenderedCents?: number } = {},
  ) => {
    setBusy(true);
    setError(null);
    const path = {
      qr: "/api/pos/sale/qr",
      reader: "/api/pos/sale/reader",
      cash: "/api/pos/sale/cash",
      stripe_app: "/api/pos/sale",
    }[payBy];
    const res = await api<Sale & { orderId: string; qrDataUrl?: string }>(path, {
      method: "POST",
      body: JSON.stringify({
        readerId,
        discountId,
        review,
        lines: cart.map((line) => ({ variantId: line.variantId, quantity: line.quantity })),
      }),
    });

    setBusy(false);
    if (res.status === 401) return setScreen({ name: "login" });
    if (!res.ok) {
      await loadCatalog();

      return setError(res.body.error || "Couldn't start the sale");
    }

    // Cash is paid on the spot: straight to Paid, with the change to hand back
    if (payBy === "cash") {
      const changeCents = Math.max(0, (tenderedCents ?? res.body.totalCents) - res.body.totalCents);

      return finishSale({ name: "paid", sale: { ...res.body, status: "PROCESSING", paymentMethod: "cash", changeCents } });
    }

    localStorage.setItem(ACTIVE_SALE_KEY, res.body.orderId);
    const sale = { ...res.body, status: "PENDING", paymentMethod: payBy };

    setScreen(payBy === "qr" ? { name: "qr", sale, qrDataUrl: res.body.qrDataUrl } : payScreen(sale));
  };

  const finishSale = async (next: Screen) => {
    localStorage.removeItem(ACTIVE_SALE_KEY);
    setCart([]);
    setError(null);
    await loadCatalog();
    setScreen(next);
  };

  const goTill = async () => {
    setError(null);
    await loadCatalog();
    setScreen({ name: "sell" });
  };
  // Phones get these as a tab bar at the bottom, in thumb reach; larger screens in the header
  const navScreen = screen.name === "sell" || screen.name === "history" || screen.name === "admin";

  return (
    <div
      className={`min-h-dvh bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 ${
        navScreen ? "pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0" : ""
      }`}
    >
      <header className="flex items-center justify-between gap-2 border-b border-neutral-200 px-4 py-2 dark:border-neutral-800">
        <div className="flex items-center gap-1">
          {(screen.name === "history" || screen.name === "admin") && (
            <span className="hidden md:block">
              <IconButton label="Back to POS" onClick={goTill}>
                <BackIcon />
              </IconButton>
            </span>
          )}
          <h1 className="text-lg font-semibold">
            GS POS
            {me && <span className="ml-2 text-sm font-normal text-neutral-500">· {me.name}</span>}
          </h1>
        </div>
        {screen.name === "sell" && (
          <nav aria-label="POS pages" className="hidden gap-1 md:flex">
            <IconButton label="History" onClick={() => setScreen({ name: "history" })}>
              <HistoryIcon />
            </IconButton>
            {/* Owner and admins (the routes check it too): reports, staff, prices, stock, discounts */}
            {canManage(me?.role) && (
              <IconButton label="Admin" onClick={() => setScreen({ name: "admin" })}>
                <AdminIcon />
              </IconButton>
            )}
            {/* Hand the device to someone else: they sign in with their own passkey */}
            <IconButton label="Switch person" onClick={logout}>
              <SwitchPersonIcon />
            </IconButton>
          </nav>
        )}
      </header>

      {error && (
        <p className="mx-4 mt-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800 dark:bg-red-950 dark:text-red-200" role="alert">
          {error}
        </p>
      )}

      {navScreen && (
        <nav
          aria-label="POS pages"
          className="fixed inset-x-0 bottom-0 z-30 flex border-t border-neutral-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          <TabButton active={screen.name === "sell"} label="POS" onClick={screen.name === "sell" ? undefined : goTill}>
            <TillIcon />
          </TabButton>
          <TabButton active={screen.name === "history"} label="History" onClick={() => setScreen({ name: "history" })}>
            <HistoryIcon />
          </TabButton>
          {canManage(me?.role) && (
            <TabButton active={screen.name === "admin"} label="Admin" onClick={() => setScreen({ name: "admin" })}>
              <AdminIcon />
            </TabButton>
          )}
          <TabButton label="Switch" onClick={logout}>
            <SwitchPersonIcon />
          </TabButton>
        </nav>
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
      {screen.name === "reader" && (
        <ReaderScreen
          sale={screen.sale}
          onCancelled={() => finishSale({ name: "sell" })}
          onDeclined={async (message) => {
            // The customer tapped Cancel: back to the till with the cart kept, to change it and review again
            localStorage.removeItem(ACTIVE_SALE_KEY);
            await loadCatalog();
            setScreen({ name: "sell" });
            setError(message);
          }}
          onError={setError}
          onPaid={() => finishSale({ name: "paid", sale: screen.sale })}
          onSignedOut={() => setScreen({ name: "login" })}
        />
      )}
      {screen.name === "qr" && (
        <QrScreen
          initialQr={screen.qrDataUrl}
          sale={screen.sale}
          onCancelled={() => finishSale({ name: "sell" })}
          onError={setError}
          onPaid={() => finishSale({ name: "paid", sale: screen.sale })}
          onSignedOut={() => setScreen({ name: "login" })}
        />
      )}
      {screen.name === "history" && (
        <HistoryScreen
          canRefund={canManage(me?.role)}
          onError={setError}
          onResume={(sale) => {
            localStorage.setItem(ACTIVE_SALE_KEY, sale.orderId);
            setScreen(payScreen(sale));
          }}
          onSignedOut={() => setScreen({ name: "login" })}
        />
      )}
      {screen.name === "admin" && <AdminScreen onError={setError} onSignedOut={toLogin} />}
      {screen.name === "paid" && (
        <PaidScreen sale={screen.sale} transferError={screen.transferError} onNext={() => setScreen({ name: "sell" })} />
      )}
    </div>
  );
}

function LoginScreen({ busy, onSubmit }: { busy: boolean; onSubmit: () => void }) {
  return (
    <div className="mx-auto mt-16 flex max-w-xs flex-col gap-4 px-4 text-center">
      <button
        className="rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"
        disabled={busy}
        type="button"
        onClick={onSubmit}
      >
        {busy ? "Checking…" : "Sign in with passkey"}
      </button>
      <p className="text-sm text-neutral-500">
        Uses Face ID or your fingerprint. New phone? Ask the owner or a manager to invite it from Admin → Devices.
      </p>
    </div>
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
  onCharge: (
    payBy: PayBy,
    options?: { readerId?: string; discountId?: string | null; review?: boolean; tenderedCents?: number },
  ) => void;
}) {
  const [query, setQuery] = useState("");
  const [picking, setPicking] = useState<Product | null>(null);
  const [readers, setReaders] = useState<Reader[]>([]);
  const [readerId, setReaderId] = useState<string | null>(null);
  // Discounts usable now; staff can pick one of the "pick" ones, automatic ones apply by themselves
  const [discounts, setDiscounts] = useState<PosDiscount[]>([]);
  const [pickedId, setPickedId] = useState<string>("");
  // Phones: the sale opens as a sheet from the bottom bar; larger screens show it alongside
  const [sheetOpen, setSheetOpen] = useState(false);
  // "Charge" opens the payment choice (card reader, QR code, cash)
  const [paying, setPaying] = useState(false);
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const hasItems = cart.length > 0;

  useEffect(() => {
    if (cart.length === 0) setSheetOpen(false);
  }, [cart.length]);

  useEffect(() => {
    (async () => {
      const res = await api<{ discounts: PosDiscount[] }>("/api/pos/discounts");

      if (res.ok) setDiscounts(res.body.discounts);
    })();
  }, []);

  // The card readers on the Stripe account; none means QR only. Reloaded when a sale gets its
  // first item: that refreshes the reader's online status and warms the server before "Charge"
  useEffect(() => {
    (async () => {
      const res = await api<{ readers: Reader[] }>("/api/pos/readers");

      if (!res.ok) return;
      const list = res.body.readers;
      const saved = localStorage.getItem(READER_KEY);

      setReaders(list);
      setReaderId(
        list.find((reader) => reader.id === saved)?.id ??
          list.find((reader) => reader.status === "online")?.id ??
          list[0]?.id ??
          null,
      );
    })();
  }, [hasItems]);

  const chooseReader = (id: string) => {
    setReaderId(id);
    localStorage.setItem(READER_KEY, id);
  };
  const reader = readers.find((r) => r.id === readerId);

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
          slug: product.slug,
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
  // A preview: the server prices the sale again with the same rules (lib/pos/discounts.ts)
  const discountLines = cart.map((line) => ({ slug: line.slug, unitPriceCents: line.priceCents, quantity: line.quantity }));
  let applied: ReturnType<typeof chooseDiscount> = null;
  let pickProblem: string | null = null;

  try {
    applied = chooseDiscount(discounts, discountLines, new Date(), pickedId || null);
  } catch (error) {
    pickProblem = (error as Error).message;
    applied = chooseDiscount(discounts, discountLines, new Date());
  }

  const discountOff = applied?.amountCents ?? 0;
  const pickable = discounts.filter((discount) => discount.applies === "pick");
  const chargeOptions = { discountId: pickedId && !pickProblem ? pickedId : null };

  // The reader stays on the splash screen while the sale is rung up (no live cart:
  // Stripe's cart layout put a "1" on the fee). Review hands the finished order to the customer.
  const cardTotal = subtotal - discountOff + fee;
  // Cash carries no service fee
  const cashTotal = subtotal - discountOff;
  const pay = (payBy: PayBy, extra: { readerId?: string; review?: boolean; tenderedCents?: number } = {}) => {
    setPaying(false);
    onCharge(payBy, { ...chargeOptions, ...extra });
  };

  return (
    <div className="md:flex md:gap-4 md:p-4">
      <section className={`flex-1 p-3 md:p-0 ${cart.length > 0 ? "pb-24" : ""}`}>
        <label className="sr-only" htmlFor="pos-search">
          Search products
        </label>
        <input
          className="mb-3 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base md:text-sm dark:border-neutral-700 dark:bg-neutral-900"
          id="pos-search"
          placeholder="Search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul className="grid grid-cols-3 gap-2 md:gap-3 lg:grid-cols-4">
          {shown.map((product) => {
            const total = product.variants.reduce((sum, v) => sum + v.available, 0);
            const added = cart.filter((line) => line.slug === product.slug).reduce((sum, line) => sum + line.quantity, 0);

            return (
              <li key={product.productId} className="flex">
                <button
                  className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white text-left active:scale-[0.98] disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900"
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
                  {/* How many are in the sale, since phones don't show the sale alongside */}
                  {added > 0 && (
                    <span className="absolute right-1 top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-neutral-900 px-1.5 text-xs font-semibold text-white">
                      {added}
                    </span>
                  )}
                  <span className="line-clamp-2 px-2 pt-1.5 text-xs font-medium md:text-sm">{product.name}</span>
                  <span className="px-2 pb-2 text-[11px] text-neutral-500 md:text-xs">
                    {money(product.priceCents)} · {total === 0 ? "sold out" : `${total} left`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Phones: a bar at the bottom with the total, opening the sale as a sheet */}
      {cart.length > 0 && !sheetOpen && (
        <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-neutral-200 bg-white p-3 md:hidden">
          <button
            className="flex w-full items-center justify-between rounded-xl bg-neutral-900 px-4 py-3.5 font-semibold text-white"
            type="button"
            onClick={() => setSheetOpen(true)}
          >
            <span>
              {itemCount} {itemCount === 1 ? "item" : "items"} · {money(subtotal - discountOff + fee)}
            </span>
            <span>Charge ›</span>
          </button>
        </div>
      )}
      {sheetOpen && (
        <button
          aria-label="Close the sale"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          type="button"
          onClick={() => setSheetOpen(false)}
        />
      )}

      <aside
        className={`${
          sheetOpen ? "fixed inset-x-0 bottom-0 z-40 max-h-[85dvh] overflow-y-auto rounded-t-2xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl" : "hidden"
        } md:static md:z-auto md:block md:max-h-none md:w-80 md:overflow-visible md:rounded-none md:bg-transparent md:p-0 md:shadow-none`}
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold">Sale</h2>
          <button className="text-sm text-neutral-500 underline md:hidden" type="button" onClick={() => setSheetOpen(false)}>
            Add more
          </button>
        </div>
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
                  className="h-10 w-10 rounded-lg border border-neutral-300 text-lg md:h-8 md:w-8 md:text-base dark:border-neutral-700"
                  type="button"
                  onClick={() => change(line.variantId, -1)}
                >
                  −
                </button>
                <span className="w-5 text-center">{line.quantity}</span>
                <button
                  aria-label={`One more ${line.productName}`}
                  className="h-10 w-10 rounded-lg border border-neutral-300 text-lg disabled:opacity-40 md:h-8 md:w-8 md:text-base dark:border-neutral-700"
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
          {applied && (
            <div className="flex justify-between text-green-700 dark:text-green-400">
              <dt>{applied.name}</dt>
              <dd>−{money(discountOff)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Service fee (5%)</dt>
            <dd>{money(fee)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd>{money(subtotal - discountOff + fee)}</dd>
          </div>
        </dl>
        {pickable.length > 0 && cart.length > 0 && (
          <label className="mt-3 flex items-center justify-between gap-2 text-sm">
            Discount
            <select
              className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-transparent px-2 py-2 text-base md:py-1 md:text-sm dark:border-neutral-700"
              value={pickedId}
              onChange={(event) => setPickedId(event.target.value)}
            >
              <option value="">{applied && !pickedId ? "Automatic only" : "No discount"}</option>
              {pickable.map((discount) => (
                <option key={discount.id} value={discount.id}>
                  {discount.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {pickProblem && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">{pickProblem}.</p>}
        {pickedId && !pickProblem && applied && applied.id !== pickedId && (
          <p className="mt-1 text-xs text-neutral-500">{applied.name} is worth more, so it applies instead (one discount per sale).</p>
        )}
        <button
          className="mt-4 w-full rounded-lg bg-neutral-900 py-3 text-lg font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          disabled={busy || cart.length === 0 || Boolean(pickProblem)}
          type="button"
          onClick={() => setPaying(true)}
        >
          {busy ? "Holding stock…" : `Charge ${money(cardTotal)}`}
        </button>
        {/* "Tap in Stripe app" (onCharge("stripe_app")) is hidden for now; its
            flow still works for sales started before, via History. */}
      </aside>

      {paying && (
        <PayDialog
          busy={busy}
          cardTotalCents={cardTotal}
          cashTotalCents={cashTotal}
          reader={reader ?? null}
          readers={readers}
          onCash={(tenderedCents) => pay("cash", { tenderedCents })}
          onChooseReader={chooseReader}
          onClose={() => setPaying(false)}
          onQr={() => pay("qr")}
          onReader={(id) => pay("reader", { readerId: id, review: true })}
        />
      )}

      {picking && (
        <div aria-labelledby="pos-picking-name" aria-modal="true" className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog">
          <button aria-label="Close" className="absolute inset-0 bg-black/50" type="button" onClick={() => setPicking(null)} />
          <div className="relative w-full max-w-sm rounded-t-2xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl dark:bg-neutral-900 sm:rounded-xl">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-300 sm:hidden" />
            <div className="mb-4 flex items-center gap-3">
              {/* Products with colours show a photo on each colour row instead */}
              {colorways(picking).length <= 1 &&
                (picking.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="h-16 w-16 shrink-0 rounded-lg border border-neutral-200 object-cover" src={picking.image} />
                ) : (
                  <div className="h-16 w-16 shrink-0 rounded-lg bg-neutral-100" />
                ))}
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 font-semibold leading-tight" id="pos-picking-name">
                  {picking.name}
                </h3>
                <p className="text-sm text-neutral-500">
                  {money(picking.priceCents)} · {colorways(picking).length > 1 ? "pick a color and size" : "pick a size"}
                </p>
              </div>
              <button
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-neutral-500 hover:bg-neutral-100"
                type="button"
                onClick={() => setPicking(null)}
              >
                ✕
              </button>
            </div>
            <div className="flex max-h-[60dvh] flex-col gap-4 overflow-y-auto">
              {colorways(picking).map((group) => (
                <section key={group.color ?? "all"} aria-label={group.color ?? undefined}>
                  {group.color && (
                    <div className="mb-2 flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt=""
                        className="h-12 w-12 rounded-lg border border-neutral-200 object-cover"
                        src={group.image ?? picking.image ?? undefined}
                      />
                      <h4 className="font-semibold">{group.color}</h4>
                    </div>
                  )}
                  <ul className={`grid gap-2 ${group.variants.length === 4 || group.variants.length > 6 ? "grid-cols-4" : "grid-cols-3"}`}>
                    {group.variants.map((variant) => {
                      const added = inCart(variant.variantId);
                      const left = variant.available - added;
                      const label = group.color ? variant.size === "Default" ? "One size" : variant.size : variantLabel(variant) || variant.sku;

                      return (
                        <li key={variant.variantId}>
                          <button
                            aria-label={`${[group.color, label].filter(Boolean).join(" ")}, ${left <= 0 ? "none left" : `${left} left`}`}
                            className={`relative flex h-16 w-full flex-col items-center justify-center rounded-xl border text-base font-semibold active:scale-[0.97] disabled:opacity-35 ${
                              added > 0 ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300 bg-white dark:border-neutral-700"
                            }`}
                            disabled={left <= 0}
                            type="button"
                            onClick={() => add(picking, variant)}
                          >
                            <span className="line-clamp-1 px-1">{label}</span>
                            <span
                              className={`text-[11px] font-normal ${
                                added > 0 ? "text-neutral-300" : left > 0 && left <= 2 ? "text-amber-700" : "text-neutral-500"
                              }`}
                            >
                              {left <= 0 ? (added > 0 ? `all ${added} in sale` : "sold out") : `${left} left`}
                            </span>
                            {added > 0 && (
                              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-[11px] text-white">
                                {added}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Rounded-up amounts a customer is likely to hand over, after the exact amount. */
function cashSuggestions(dueCents: number) {
  const ups = [500, 1000, 2000, 5000, 10000].map((step) => Math.ceil(dueCents / step) * step);

  return [...new Set([dueCents, ...ups])].filter((cents) => cents >= dueCents).slice(0, 4);
}

/** "Charge": pick how the customer pays. Card and QR include the service fee; cash doesn't. */
function PayDialog({
  busy,
  cardTotalCents,
  cashTotalCents,
  reader,
  readers,
  onReader,
  onChooseReader,
  onQr,
  onCash,
  onClose,
}: {
  busy: boolean;
  cardTotalCents: number;
  cashTotalCents: number;
  reader: Reader | null;
  readers: Reader[];
  onReader: (readerId: string) => void;
  onChooseReader: (readerId: string) => void;
  onQr: () => void;
  onCash: (tenderedCents: number) => void;
  onClose: () => void;
}) {
  const [cash, setCash] = useState(false);
  const [received, setReceived] = useState("");
  const receivedCents = Math.round(Number.parseFloat(received || "0") * 100);
  const enough = Number.isFinite(receivedCents) && receivedCents >= cashTotalCents;

  return (
    <div aria-labelledby="pos-pay-title" aria-modal="true" className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog">
      <button aria-label="Close" className="absolute inset-0 bg-black/50" type="button" onClick={onClose} />
      <div className="relative w-full max-w-sm rounded-t-2xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl dark:bg-neutral-900 sm:rounded-xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold" id="pos-pay-title">
            {cash ? "Cash" : "How is the customer paying?"}
          </h3>
          <button
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            type="button"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {!cash ? (
          <div className="flex flex-col gap-3">
            {reader && (
              <div>
                <button
                  className="flex w-full items-center justify-between rounded-lg bg-neutral-900 px-4 py-4 text-left font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
                  disabled={busy || reader.status === "offline"}
                  type="button"
                  onClick={() => onReader(reader.id)}
                >
                  <span>
                    Card reader
                    <span className="block text-xs font-normal opacity-70">
                      {reader.status === "offline" ? `${readerName(reader)} is offline` : `Customer reviews and pays on ${readerName(reader)}`}
                    </span>
                  </span>
                  <span>{money(cardTotalCents)}</span>
                </button>
                {readers.length > 1 && (
                  <label className="mt-1 flex items-center justify-end gap-2 text-xs text-neutral-500">
                    Reader
                    <select
                      className="rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
                      value={reader.id}
                      onChange={(event) => onChooseReader(event.target.value)}
                    >
                      {readers.map((r) => (
                        <option key={r.id} value={r.id}>
                          {readerName(r)}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            )}
            <button
              className="flex w-full items-center justify-between rounded-lg border border-neutral-300 px-4 py-4 text-left font-semibold disabled:opacity-40 dark:border-neutral-700"
              disabled={busy}
              type="button"
              onClick={onQr}
            >
              <span>
                QR code
                <span className="block text-xs font-normal text-neutral-500">Customer scans and pays on their phone</span>
              </span>
              <span>{money(cardTotalCents)}</span>
            </button>
            <button
              className="flex w-full items-center justify-between rounded-lg border border-neutral-300 px-4 py-4 text-left font-semibold disabled:opacity-40 dark:border-neutral-700"
              disabled={busy}
              type="button"
              onClick={() => setCash(true)}
            >
              <span>
                Cash
                <span className="block text-xs font-normal text-neutral-500">No service fee</span>
              </span>
              <span>{money(cashTotalCents)}</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-center text-sm text-neutral-500">
              Amount due <span className="block text-4xl font-bold text-neutral-900 dark:text-white">{money(cashTotalCents)}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {cashSuggestions(cashTotalCents).map((cents) => (
                <button
                  key={cents}
                  className={`rounded-lg border py-3 font-semibold ${
                    receivedCents === cents ? "border-neutral-900 bg-neutral-100 dark:border-white dark:bg-neutral-800" : "border-neutral-300 dark:border-neutral-700"
                  }`}
                  type="button"
                  onClick={() => setReceived((cents / 100).toFixed(2))}
                >
                  {cents === cashTotalCents ? `Exact ${money(cents)}` : money(cents)}
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between gap-2 text-sm">
              Cash received
              <input
                className="w-32 rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-right text-base dark:border-neutral-700"
                inputMode="decimal"
                placeholder="0.00"
                value={received}
                onChange={(event) => setReceived(event.target.value.replace(/[^0-9.]/g, ""))}
              />
            </label>
            <p className="flex justify-between border-t border-neutral-200 pt-3 text-lg font-semibold dark:border-neutral-800" role="status">
              <span>Change</span>
              <span>{enough ? money(receivedCents - cashTotalCents) : "—"}</span>
            </p>
            <button
              className="w-full rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
              disabled={busy || !enough}
              type="button"
              onClick={() => onCash(receivedCents)}
            >
              {busy ? "Recording…" : enough ? `Take ${money(receivedCents)} cash` : `Enter at least ${money(cashTotalCents)}`}
            </button>
            <button className="py-1 text-sm underline" type="button" onClick={() => setCash(false)}>
              Back to payment options
            </button>
          </div>
        )}
      </div>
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
      <p className="text-2xl">
        {money(sale.totalCents)}
        {sale.paymentMethod === "cash" && <span className="text-base text-neutral-500"> cash</span>}
      </p>
      {sale.paymentMethod === "cash" && (sale.changeCents ?? 0) > 0 && (
        <p className="rounded-lg bg-amber-100 px-4 py-3 text-xl font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Give change: {money(sale.changeCents!)}
        </p>
      )}
      <p className="text-sm text-neutral-500">{sale.orderNumber}</p>
      <ReceiptForm orderId={sale.orderId} />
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

function saleStatus(sale: SaleRecord, now: number): { label: string; tone: string } {
  if (sale.refundedAt)
    return {
      label: "Refunded",
      tone: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
    };
  if (sale.status === "CANCELLED") {
    return {
      label: "Cancelled",
      tone: "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
    };
  }
  if (sale.status === "PENDING") {
    const held = sale.holdExpiresAt && new Date(sale.holdExpiresAt).getTime() > now;

    return {
      label: held ? "Waiting for payment" : "Unpaid, hold expired",
      tone: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
    };
  }

  return {
    label: "Paid",
    tone: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200",
  };
}

const isPaid = (sale: SaleRecord) => !sale.refundedAt && sale.status !== "PENDING" && sale.status !== "CANCELLED";

type HistoryStatus = "paid" | "unpaid" | "refunded" | "cancelled" | "all";
type HistoryPeriod = "today" | "week" | "month" | "all";

/** Local midnight today, or 7 / 30 days back; null for any time. */
function periodStart(period: HistoryPeriod): Date | null {
  if (period === "all") return null;
  const start = new Date();

  start.setHours(0, 0, 0, 0);
  if (period === "week") start.setDate(start.getDate() - 6);
  if (period === "month") start.setDate(start.getDate() - 29);

  return start;
}

function HistoryScreen({
  canRefund,
  onResume,
  onError,
  onSignedOut,
}: {
  canRefund: boolean;
  onResume: (sale: Sale) => void;
  onError: (message: string | null) => void;
  onSignedOut: () => void;
}) {
  const [sales, setSales] = useState<SaleRecord[] | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  // "" = everyone / any
  const [soldBy, setSoldBy] = useState("");
  const [sellers, setSellers] = useState<string[]>([]);
  // Paid sales by default: what staff look for to refund or email a receipt
  const [status, setStatus] = useState<HistoryStatus>("paid");
  const [method, setMethod] = useState("");
  const [period, setPeriod] = useState<HistoryPeriod>("all");

  const load = useCallback(async () => {
    const params = new URLSearchParams({ status });

    if (soldBy) params.set("soldBy", soldBy);
    if (method) params.set("method", method);
    const since = periodStart(period);

    if (since) params.set("since", since.toISOString());
    const res = await api<{ sales: SaleRecord[]; sellers: string[] }>(`/api/pos/sales?${params}`);

    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't load the history");
    setSales(res.body.sales);
    setSellers(res.body.sellers ?? []);
  }, [onError, onSignedOut, soldBy, status, method, period]);

  useEffect(() => {
    load();
  }, [load]);

  if (!sales) return <p className="p-6 text-center">Loading…</p>;

  const now = Date.now();
  const paidShown = sales.filter(isPaid);
  const select =
    "rounded-md border border-neutral-300 bg-white px-2 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-900";
  const filtered = status !== "all" || method !== "" || period !== "all" || soldBy !== "";

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3 p-4">
      <div className="flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="pos-history-status">
          Status
        </label>
        <select
          className={select}
          id="pos-history-status"
          value={status}
          onChange={(e) => {
            setOpenId(null);
            setStatus(e.target.value as HistoryStatus);
          }}
        >
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
          <option value="refunded">Refunded</option>
          <option value="cancelled">Cancelled</option>
          <option value="all">All sales</option>
        </select>
        <label className="sr-only" htmlFor="pos-history-period">
          When
        </label>
        <select
          className={select}
          id="pos-history-period"
          value={period}
          onChange={(e) => {
            setOpenId(null);
            setPeriod(e.target.value as HistoryPeriod);
          }}
        >
          <option value="today">Today</option>
          <option value="week">Last 7 days</option>
          <option value="month">Last 30 days</option>
          <option value="all">Any time</option>
        </select>
        <label className="sr-only" htmlFor="pos-history-method">
          Paid by
        </label>
        <select
          className={select}
          id="pos-history-method"
          value={method}
          onChange={(e) => {
            setOpenId(null);
            setMethod(e.target.value);
          }}
        >
          <option value="">Any payment</option>
          <option value="reader">Card reader</option>
          <option value="qr">QR code</option>
          <option value="cash">Cash</option>
          <option value="stripe_app">Stripe app</option>
        </select>
        {sellers.length > 0 && (
          <>
            <label className="sr-only" htmlFor="pos-sold-by">
              Sold by
            </label>
            <select
              className={select}
              id="pos-sold-by"
              value={soldBy}
              onChange={(e) => {
                setOpenId(null);
                setSoldBy(e.target.value);
              }}
            >
              <option value="">Everyone</option>
              {sellers.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      {sales.length === 0 ? (
        <p className="p-6 text-center text-sm text-neutral-500">
          {filtered ? "No sales match these filters." : "No POS sales yet."}
        </p>
      ) : (
        <p className="text-sm text-neutral-500">
          {paidShown.length} paid {paidShown.length === 1 ? "sale" : "sales"} shown,{" "}
          {money(paidShown.reduce((sum, sale) => sum + sale.totalCents, 0))}
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {sales.map((sale) => {
          const status = saleStatus(sale, now);
          const open = openId === sale.orderId;

          return (
            <li
              key={sale.orderId}
              className="rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
            >
              <button
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                type="button"
                onClick={() => setOpenId(open ? null : sale.orderId)}
              >
                <span className="min-w-0">
                  <span className="block font-semibold">{money(sale.totalCents)}</span>
                  <span className="block truncate text-xs text-neutral-500">
                    {new Date(sale.createdAt).toLocaleString([], {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}{" "}
                    {sale.soldBy && <>· {sale.soldBy} </>}· {sale.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}
                  </span>
                </span>
                <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${status.tone}`}>
                  {status.label}
                </span>
              </button>
              {open && (
                <SaleDetail
                  canRefund={canRefund}
                  sale={sale}
                  onChanged={load}
                  onError={onError}
                  onResume={() => onResume(sale)}
                  onSignedOut={onSignedOut}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SaleDetail({
  canRefund,
  sale,
  onChanged,
  onResume,
  onError,
  onSignedOut,
}: {
  canRefund: boolean;
  sale: SaleRecord;
  onChanged: () => Promise<void>;
  onResume: () => void;
  onError: (message: string | null) => void;
  onSignedOut: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [restock, setRestock] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const refund = async () => {
    setBusy(true);
    onError(null);
    const res = await api<{ restocked: boolean }>(`/api/pos/sale/${sale.orderId}/refund`, {
      method: "POST",
      body: JSON.stringify({ restock }),
    });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't refund");
    setConfirming(false);
    setNotice(`Refunded ${money(sale.totalCents)}${res.body.restocked ? ". The items are back in stock." : "."}`);
    await onChanged();
  };

  // Mark paid again on a paid sale only retries the client's transfer
  const retryTransfer = async () => {
    setBusy(true);
    onError(null);
    const res = await api<{ transferError?: string }>(`/api/pos/sale/${sale.orderId}/mark-paid`, {
      method: "POST",
      body: "{}",
    });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok || res.body.transferError) return onError(res.body.error || res.body.transferError || "Retry failed");
    await onChanged();
  };

  return (
    <div className="flex flex-col gap-3 border-t border-neutral-200 px-4 py-3 text-sm dark:border-neutral-800">
      <p className="text-xs text-neutral-500">
        {sale.orderNumber}
        {sale.soldBy && ` · sold by ${sale.soldBy}`}
      </p>
      <ul className="flex flex-col gap-1">
        {sale.items.map((item) => (
          <li key={item.sku} className="flex justify-between gap-3">
            <span>
              {item.quantity}× {item.name}
              {(item.color || (item.size && item.size !== "Default")) && (
                <span className="text-neutral-500">
                  {" "}
                  ({[item.color, item.size === "Default" ? null : item.size].filter(Boolean).join(" / ")})
                </span>
              )}
            </span>
            <span>{money(item.priceCents * item.quantity)}</span>
          </li>
        ))}
        {sale.discountCents > 0 && (
          <li className="flex justify-between gap-3 text-green-700 dark:text-green-400">
            <span>{sale.discountName || "Discount"}</span>
            <span>−{money(sale.discountCents)}</span>
          </li>
        )}
        <li className="flex justify-between gap-3 text-neutral-500">
          <span>Service fee</span>
          <span>{money(sale.serviceFeeCents)}</span>
        </li>
        <li className="flex justify-between gap-3 font-semibold">
          <span>Total</span>
          <span>{money(sale.totalCents)}</span>
        </li>
      </ul>
      {sale.refundedAt && (
        <p className="text-neutral-500">
          Refunded{" "}
          {new Date(sale.refundedAt).toLocaleString([], {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </p>
      )}
      {notice && <p className="text-green-700 dark:text-green-400">{notice}</p>}

      {isPaid(sale) && <ReceiptForm initialEmail={sale.receiptEmail} orderId={sale.orderId} onSent={onChanged} />}

      {sale.status === "PENDING" && (
        <button
          className="rounded-lg bg-neutral-900 py-3 font-semibold text-white dark:bg-white dark:text-neutral-900"
          type="button"
          onClick={onResume}
        >
          Open this sale (Mark paid or Cancel)
        </button>
      )}

      {/* QR sales are split by Stripe itself; only Stripe-app sales send the share separately */}
      {isPaid(sale) && sale.paymentMethod === "stripe_app" && !sale.transferId && (
        <div className="rounded-md bg-amber-100 px-3 py-2 text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          <p>The client&apos;s share hasn&apos;t been sent for this sale.</p>
          <button className="mt-1 underline disabled:opacity-50" disabled={busy} type="button" onClick={retryTransfer}>
            Retry sending
          </button>
        </div>
      )}

      {isPaid(sale) && !canRefund && <p className="text-neutral-500">Only the owner, an admin or a manager can refund a sale.</p>}

      {isPaid(sale) && canRefund && !confirming && (
        <button
          className="rounded-lg border border-red-700 py-3 font-semibold text-red-700 disabled:opacity-50 dark:border-red-400 dark:text-red-400"
          disabled={busy}
          type="button"
          onClick={() => setConfirming(true)}
        >
          Refund
        </button>
      )}

      {isPaid(sale) && canRefund && confirming && (
        <div className="flex flex-col gap-3 rounded-md bg-red-50 p-3 dark:bg-red-950">
          <p className="font-semibold">
            {sale.paymentMethod === "cash"
              ? `Refund ${money(sale.totalCents)} in cash?`
              : `Refund ${money(sale.totalCents)} to the customer's card?`}
          </p>
          <p className="text-neutral-600 dark:text-neutral-300">
            {sale.paymentMethod === "cash"
              ? "Hand the cash back from the till. The sale is marked refunded. This can't be undone."
              : "The whole sale is refunded and the client's share is taken back. This can't be undone."}
          </p>
          <label className="flex items-center gap-2" htmlFor={`restock-${sale.orderId}`}>
            <input
              checked={restock}
              id={`restock-${sale.orderId}`}
              type="checkbox"
              onChange={(e) => setRestock(e.target.checked)}
            />
            Put the items back in stock
          </label>
          <div className="flex gap-2">
            <button
              className="flex-1 rounded-lg bg-red-700 py-3 font-semibold text-white disabled:opacity-50"
              disabled={busy}
              type="button"
              onClick={refund}
            >
              {busy ? "Refunding…" : `Yes, refund ${money(sale.totalCents)}`}
            </button>
            <button
              className="flex-1 rounded-lg border border-neutral-300 py-3 disabled:opacity-50 dark:border-neutral-700"
              disabled={busy}
              type="button"
              onClick={() => setConfirming(false)}
            >
              Keep sale
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const QR_POLL_MS = 2000;

function QrScreen({
  sale,
  initialQr,
  onPaid,
  onCancelled,
  onError,
  onSignedOut,
}: {
  sale: Sale;
  initialQr?: string;
  onPaid: () => void;
  onCancelled: () => void;
  onError: (message: string | null) => void;
  onSignedOut: () => void;
}) {
  const [qr, setQr] = useState(initialQr);
  const [busy, setBusy] = useState(false);
  // The latest handlers, so polling isn't restarted each time the parent redraws
  const handlers = useRef({ onPaid, onCancelled, onError, onSignedOut });
  const hasQr = useRef(Boolean(initialQr));

  handlers.current = { onPaid, onCancelled, onError, onSignedOut };

  // Ask the server every few seconds; it also asks Stripe, in case the webhook is slow
  useEffect(() => {
    let done = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const finish = (next: () => void) => {
      done = true;
      clearInterval(timer);
      next();
    };

    const check = async () => {
      const res = await api<{ status: string; qrDataUrl?: string }>(`/api/pos/sale/${sale.orderId}/qr`);
      const h = handlers.current;

      if (done) return;
      if (res.status === 401) return finish(h.onSignedOut);
      if (!res.ok) return; // try again on the next tick
      if (res.body.status === "paid") return finish(h.onPaid);
      if (res.body.status === "expired") {
        return finish(() => {
          h.onCancelled();
          h.onError("The QR code expired before it was paid, so the sale was cancelled and the stock released.");
        });
      }
      if (res.body.status === "cancelled") return finish(h.onCancelled);
      if (res.body.qrDataUrl) setQr(res.body.qrDataUrl);
    };

    if (!hasQr.current) check();
    timer = setInterval(check, QR_POLL_MS);

    return () => {
      done = true;
      clearInterval(timer);
    };
  }, [sale.orderId]);

  const cancel = async () => {
    setBusy(true);
    onError(null);
    const res = await api<{ code?: string }>(`/api/pos/sale/${sale.orderId}/cancel`, { method: "POST" });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (res.body.code === "already_paid") return onPaid();
    if (!res.ok) return onError(res.body.error || "Couldn't cancel");
    onCancelled();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 p-6 text-center">
      <p className="text-sm text-neutral-500">{sale.orderNumber}</p>
      <p className="text-5xl font-bold">{money(sale.totalCents)}</p>
      <div className="rounded-xl bg-white p-3">
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={`QR code to pay ${money(sale.totalCents)}`} className="h-64 w-64" src={qr} />
        ) : (
          <div className="flex h-64 w-64 items-center justify-center text-sm text-neutral-500">Loading QR code…</div>
        )}
      </div>
      <p className="text-sm">
        Customer scans with their phone camera and pays with Apple Pay, Google Pay or a card. This screen turns to Paid by
        itself.
      </p>
      <p className="animate-pulse text-sm text-neutral-500" role="status">
        Waiting for payment…
      </p>
      <button className="py-2 text-sm underline disabled:opacity-50" disabled={busy} type="button" onClick={cancel}>
        {busy ? "Cancelling…" : "Cancel sale (releases the stock)"}
      </button>
    </div>
  );
}

function readerName(reader: Reader) {
  const name = reader.label || reader.id;

  return reader.status === "offline" ? `${name} (offline)` : name;
}

// Quick, so the card prompt follows soon after the customer taps Pay on the review
const READER_POLL_MS = 1000;

/** Waits while the customer pays on the card reader; after a decline, try again or cancel. */
function ReaderScreen({
  sale,
  onPaid,
  onCancelled,
  onDeclined,
  onError,
  onSignedOut,
}: {
  sale: Sale;
  onPaid: () => void;
  onCancelled: () => void;
  onDeclined: (message: string) => void;
  onError: (message: string | null) => void;
  onSignedOut: () => void;
}) {
  const [failure, setFailure] = useState<string | null>(null);
  // A failure on the review (nobody tapped) is retried by showing the review again
  const [failedReview, setFailedReview] = useState(false);
  const [reviewing, setReviewing] = useState(Boolean(sale.review));
  const [busy, setBusy] = useState(false);
  // The latest handlers, so polling isn't restarted each time the parent redraws
  const handlers = useRef({ onPaid, onCancelled, onDeclined, onError, onSignedOut });

  handlers.current = { onPaid, onCancelled, onDeclined, onError, onSignedOut };

  // Ask the server every few seconds; it also asks Stripe, in case the webhook is slow
  useEffect(() => {
    let done = false;
    const finish = (next: () => void) => {
      done = true;
      clearInterval(timer);
      next();
    };

    const check = async () => {
      const res = await api<{ status: string; message?: string; stage?: string }>(`/api/pos/sale/${sale.orderId}/reader`);
      const h = handlers.current;

      if (done) return;
      if (res.status === 401) return finish(h.onSignedOut);
      if (!res.ok) return; // try again on the next tick
      if (res.body.status === "paid") return finish(h.onPaid);
      if (res.body.status === "expired") {
        return finish(() => {
          h.onCancelled();
          h.onError("The sale wasn't paid in time, so it was cancelled and the stock released.");
        });
      }
      if (res.body.status === "cancelled") return finish(h.onCancelled);
      if (res.body.status === "declined") return finish(() => h.onDeclined(res.body.message || "The customer tapped Cancel."));
      setReviewing(res.body.status === "reviewing");
      setFailedReview(res.body.status === "failed" && res.body.stage === "review");
      setFailure(res.body.status === "failed" ? res.body.message || "The card wasn't accepted." : null);
    };

    const timer = setInterval(check, READER_POLL_MS);

    check();

    return () => {
      done = true;
      clearInterval(timer);
    };
  }, [sale.orderId]);

  const retry = async () => {
    setBusy(true);
    onError(null);
    const res = await api<{ status: string }>(`/api/pos/sale/${sale.orderId}/reader`, { method: "POST" });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't send the sale to the reader");
    if (res.body.status === "paid") return onPaid();
    if (res.body.status === "cancelled" || res.body.status === "expired") return onCancelled();
    setReviewing(res.body.status === "reviewing");
    setFailedReview(false);
    setFailure(null);
  };

  const cancel = async () => {
    setBusy(true);
    onError(null);
    const res = await api<{ code?: string }>(`/api/pos/sale/${sale.orderId}/cancel`, { method: "POST" });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (res.body.code === "already_paid") return onPaid();
    if (!res.ok) return onError(res.body.error || "Couldn't cancel");
    onCancelled();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 p-6 text-center">
      <p className="text-sm text-neutral-500">{sale.orderNumber}</p>
      <p className="text-5xl font-bold">{money(sale.totalCents)}</p>
      {failure ? (
        <>
          <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-800 dark:bg-red-950 dark:text-red-200" role="alert">
            {failure}
          </p>
          <button
            className="w-full rounded-lg bg-neutral-900 py-3 font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
            disabled={busy}
            type="button"
            onClick={retry}
          >
            {busy ? "Sending…" : failedReview ? "Show the review again" : "Try again on the reader"}
          </button>
        </>
      ) : reviewing ? (
        <>
          <p className="text-sm">
            The customer is checking the order on the reader. When they tap Pay, it asks for their card. If they tap Cancel,
            you go back to the cart.
          </p>
          <p className="animate-pulse text-sm text-neutral-500" role="status">
            Waiting for the customer to tap Pay…
          </p>
        </>
      ) : (
        <>
          <p className="text-sm">Customer taps, inserts or swipes their card on the reader. This screen turns to Paid by itself.</p>
          <p className="animate-pulse text-sm text-neutral-500" role="status">
            Waiting for the card…
          </p>
        </>
      )}
      <button className="py-2 text-sm underline disabled:opacity-50" disabled={busy} type="button" onClick={cancel}>
        {busy ? "Working…" : "Cancel sale (releases the stock)"}
      </button>
    </div>
  );
}

/** "Email receipt": the customer's address, typed by staff or by the customer. Can be sent again. */
function ReceiptForm({
  orderId,
  initialEmail,
  onSent,
}: {
  orderId: string;
  initialEmail?: string | null;
  onSent?: () => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState(initialEmail ?? null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setProblem(null);
    const res = await api<{ sentTo: string }>(`/api/pos/sale/${orderId}/receipt`, {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    setBusy(false);
    if (!res.ok) return setProblem(res.body.error || "Couldn't send the receipt");
    setSentTo(res.body.sentTo);
    setEmail("");
    await onSent?.();
  };

  return (
    <form className="flex flex-col gap-2 text-left text-sm" onSubmit={send}>
      <label className="text-neutral-500" htmlFor={`receipt-${orderId}`}>
        {sentTo ? `Receipt sent to ${sentTo}. Send again to:` : "Email a receipt (optional)"}
      </label>
      <div className="flex gap-2">
        <input
          autoComplete="off"
          className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
          id={`receipt-${orderId}`}
          inputMode="email"
          placeholder="customer@email.com"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button
          className="rounded-lg border border-neutral-300 px-4 py-2 font-semibold disabled:opacity-40 dark:border-neutral-700"
          disabled={busy || !email.trim()}
          type="submit"
        >
          {busy ? "Sending…" : "Send"}
        </button>
      </div>
      {problem && (
        <p className="text-red-700 dark:text-red-400" role="alert">
          {problem}
        </p>
      )}
    </form>
  );
}

// ---------------------------------------------------------------------------
// Admin (owner and admins): sales & staff, products (price and stock)
// ---------------------------------------------------------------------------

function AdminScreen({ onError, onSignedOut }: { onError: (message: string | null) => void; onSignedOut: () => void }) {
  const [tab, setTab] = useState<"sales" | "devices" | "products" | "discounts">("sales");

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-4 flex gap-2" role="tablist">
        {(
          [
            ["sales", "Sales & staff"],
            ["devices", "Devices"],
            ["products", "Products"],
            ["discounts", "Discounts"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            aria-selected={tab === key}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              tab === key ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "border border-neutral-300 dark:border-neutral-700"
            }`}
            role="tab"
            type="button"
            onClick={() => {
              onError(null);
              setTab(key);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "sales" && <ReportsPanel onError={onError} onSignedOut={onSignedOut} />}
      {tab === "devices" && <DevicesPanel onError={onError} onSignedOut={onSignedOut} />}
      {tab === "products" && <ProductsPanel onError={onError} onSignedOut={onSignedOut} />}
      {tab === "discounts" && <DiscountsPanel onError={onError} onSignedOut={onSignedOut} />}
    </div>
  );
}

type Period = "today" | "yesterday" | "week" | "month" | "30days";

const PERIODS: Array<[Period, string]> = [
  ["today", "Today"],
  ["yesterday", "Yesterday"],
  ["week", "Last 7 days"],
  ["month", "This month"],
  ["30days", "Last 30 days"],
];

// The owner's own days: local midnight to local midnight
function periodRange(period: Period) {
  const start = new Date();

  start.setHours(0, 0, 0, 0);
  const day = (offset: number) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);

  switch (period) {
    case "today":
      return { from: day(0), to: day(1) };
    case "yesterday":
      return { from: day(-1), to: day(0) };
    case "week":
      return { from: day(-6), to: day(1) };
    case "month":
      return { from: new Date(start.getFullYear(), start.getMonth(), 1), to: day(1) };
    case "30days":
      return { from: day(-29), to: day(1) };
  }
}

interface Report {
  totals: {
    sales: number;
    items: number;
    takenCents: number;
    feesCents: number;
    clientShareCents: number;
    discountCents: number;
    refunds: number;
    refundedCents: number;
  };
  people: Array<{
    name: string;
    role: PosPerson["role"] | "former";
    canSignIn: boolean;
    sales: number;
    items: number;
    takenCents: number;
    refunds: number;
    lastSaleAt: string | null;
  }>;
  byMethod: Array<{ method: string; sales: number; takenCents: number }>;
}

const METHOD_NAMES: Record<string, string> = { reader: "Card reader", qr: "QR code", cash: "Cash", stripe_app: "Stripe app" };

function ReportsPanel({ onError, onSignedOut }: { onError: (message: string | null) => void; onSignedOut: () => void }) {
  const [period, setPeriod] = useState<Period>("today");
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let current = true;

    (async () => {
      setLoading(true);
      const { from, to } = periodRange(period);
      const res = await api<Report>(
        `/api/pos/reports?from=${encodeURIComponent(from.toISOString())}&to=${encodeURIComponent(to.toISOString())}`,
      );

      if (!current) return;
      setLoading(false);
      if (res.status === 401) return onSignedOut();
      if (!res.ok) return onError(res.body.error || "Couldn't load the report");
      setReport(res.body);
    })();

    return () => {
      current = false;
    };
  }, [period, onError, onSignedOut]);

  const tile = (label: string, value: string, hint?: string) => (
    <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
      {hint && <p className="text-xs text-neutral-500">{hint}</p>}
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        Period
        <select
          className="rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
          value={period}
          onChange={(event) => setPeriod(event.target.value as Period)}
        >
          {PERIODS.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        {loading && <span className="text-neutral-500">Loading…</span>}
      </label>

      {report && (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {tile("Taken", money(report.totals.takenCents), `${report.totals.sales} sales · ${report.totals.items} items`)}
            {tile("Your fees", money(report.totals.feesCents))}
            {tile("Client's share", money(report.totals.clientShareCents))}
            {report.totals.discountCents > 0 && tile("Discounts given", money(report.totals.discountCents))}
            {tile(
              "Refunded",
              money(report.totals.refundedCents),
              `${report.totals.refunds} ${report.totals.refunds === 1 ? "sale" : "sales"}`,
            )}
            {report.byMethod.map((row) =>
              tile(METHOD_NAMES[row.method] ?? row.method, money(row.takenCents), `${row.sales} sales`),
            )}
          </div>

          <section>
            <h2 className="mb-2 font-semibold">Staff</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-neutral-500">
                  <tr>
                    <th className="py-1 pr-3 font-normal">Name</th>
                    <th className="py-1 pr-3 font-normal">Sales</th>
                    <th className="py-1 pr-3 font-normal">Items</th>
                    <th className="py-1 pr-3 font-normal">Taken</th>
                    <th className="py-1 pr-3 font-normal">Refunded</th>
                    <th className="py-1 font-normal">Last sale</th>
                  </tr>
                </thead>
                <tbody>
                  {report.people.map((person) => (
                    <tr key={person.name} className="border-t border-neutral-200 dark:border-neutral-800">
                      <td className="py-2 pr-3">
                        {person.name}
                        <span className="block text-xs text-neutral-500">
                          {person.role === "owner"
                            ? "Owner"
                            : person.role === "former"
                              ? "No longer on the staff list"
                              : `${ROLE_NAMES[person.role]} · ${person.canSignIn ? "can sign in" : "switched off"}`}
                        </span>
                      </td>
                      <td className="py-2 pr-3">{person.sales}</td>
                      <td className="py-2 pr-3">{person.items}</td>
                      <td className="py-2 pr-3">{money(person.takenCents)}</td>
                      <td className="py-2 pr-3">{person.refunds}</td>
                      <td className="py-2 text-neutral-500">
                        {person.lastSaleAt
                          ? new Date(person.lastSaleAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })
                          : "–"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              Each sale is in History (filter by who sold it). Add staff or switch someone off in the Studio →
              Store Setup → POS.
            </p>
          </section>
        </>
      )}
    </div>
  );
}

interface ManagedProduct {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  priceCents: number | null;
  variants: Array<{ variantId: string; sku: string; label: string; stock: number; held: number }>;
}

interface ArchivedProduct {
  archiveId: string;
  productId: string;
  name: string;
  scope: "pos" | "everywhere";
  archivedAt: string;
  archivedBy: string | null;
  stock: number;
}

function ProductsPanel({ onError, onSignedOut }: { onError: (message: string | null) => void; onSignedOut: () => void }) {
  const [products, setProducts] = useState<ManagedProduct[] | null>(null);
  const [archived, setArchived] = useState<ArchivedProduct[]>([]);
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [list, removed] = await Promise.all([
      api<{ products: ManagedProduct[] }>("/api/pos/manage"),
      api<{ archived: ArchivedProduct[] }>("/api/pos/manage/products"),
    ]);

    if (list.status === 401 || removed.status === 401) return onSignedOut();
    if (!list.ok) return onError(list.body.error || "Couldn't load products");
    setProducts(list.body.products);
    if (removed.ok) setArchived(removed.body.archived);
  }, [onError, onSignedOut]);

  useEffect(() => {
    load();
  }, [load]);

  const update = (slug: string, change: (product: ManagedProduct) => ManagedProduct) =>
    setProducts((list) => list?.map((product) => (product.slug === slug ? change(product) : product)) ?? null);

  const changed = async (message: string) => {
    setNotice(message);
    await load();
  };

  const shown = (products ?? []).filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="flex flex-col gap-3">
      {adding ? (
        <AddProductForm
          onCancel={() => setAdding(false)}
          onCreated={async (name) => {
            setAdding(false);
            await changed(`${name} added. It's on the POS now, and hidden from the website until you show it in the Studio.`);
          }}
          onSignedOut={onSignedOut}
        />
      ) : (
        <button
          className="self-start rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-neutral-900"
          type="button"
          onClick={() => {
            setNotice(null);
            setAdding(true);
          }}
        >
          + Add product
        </button>
      )}
      {notice && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800 dark:bg-green-950 dark:text-green-300" role="status">
          {notice}
        </p>
      )}
      <input
        aria-label="Search products"
        className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700"
        placeholder="Search products"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {!products && <p className="text-sm text-neutral-500">Loading…</p>}
      {shown.map((product) => (
        <ManagedProductCard
          key={product.slug}
          product={product}
          update={update}
          onRemoved={(scope) =>
            changed(
              `${product.name} removed from the POS${scope === "everywhere" ? " and the online store" : ""}. Restore it below any time.`,
            )
          }
          onSignedOut={onSignedOut}
        />
      ))}
      <p className="text-xs text-neutral-500">
        Stock changes are logged in the Studio (Store Setup → Inventory Log), where they can be undone. Prices change on the
        website too.
      </p>
      {archived.length > 0 && (
        <RemovedProducts
          archived={archived}
          onRestored={(name) => changed(`${name} is back on the POS.`)}
          onSignedOut={onSignedOut}
        />
      )}
    </div>
  );
}

function RemovedProducts({
  archived,
  onRestored,
  onSignedOut,
}: {
  archived: ArchivedProduct[];
  onRestored: (name: string) => void;
  onSignedOut: () => void;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  const restore = async (entry: ArchivedProduct) => {
    setBusy(entry.archiveId);
    setProblem(null);
    const res = await api("/api/pos/manage/products/restore", {
      method: "POST",
      body: JSON.stringify({ archiveId: entry.archiveId }),
    });

    setBusy(null);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setProblem(res.body.error || "Couldn't restore it");
    onRestored(entry.name);
  };

  return (
    <section className="mt-4 flex flex-col gap-2">
      <h3 className="text-sm font-semibold">Removed products ({archived.length})</h3>
      <p className="text-xs text-neutral-500">Archived, not deleted: their stock and past sales are kept.</p>
      {problem && (
        <p className="text-sm text-red-700 dark:text-red-400" role="alert">
          {problem}
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {archived.map((entry) => (
          <li key={entry.archiveId} className="flex items-center gap-3 rounded-lg border border-dashed border-neutral-300 p-3 text-sm dark:border-neutral-700">
            <span className="flex-1">
              <span className="font-medium">{entry.name}</span>
              <span className="block text-xs text-neutral-500">
                {entry.scope === "everywhere" ? "Off the POS and the website" : "Off the POS only"} · removed{" "}
                {new Date(entry.archivedAt).toLocaleDateString([], { dateStyle: "medium" })}
                {entry.archivedBy ? ` by ${entry.archivedBy}` : ""} · {entry.stock} in stock
              </span>
            </span>
            <button
              className="rounded-lg border border-neutral-300 px-3 py-2 font-semibold disabled:opacity-40 dark:border-neutral-700"
              disabled={busy !== null}
              type="button"
              onClick={() => restore(entry)}
            >
              {busy === entry.archiveId ? "Restoring…" : "Restore"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// "Black, cream" → ["Black", "Cream"], without repeats
const parseList = (text: string) => {
  const seen = new Set<string>();

  return text
    .split(",")
    .map((item) => item.trim().replace(/\s+/g, " "))
    .filter((item) => item && !seen.has(item.toLowerCase()) && seen.add(item.toLowerCase()))
    .map((item) => item[0].toUpperCase() + item.slice(1));
};

const SIZE_PRESETS = ["S, M, L, XL", "S, M, L, XL, XXL", "One Size"];

function AddProductForm({
  onCancel,
  onCreated,
  onSignedOut,
}: {
  onCancel: () => void;
  onCreated: (name: string) => void;
  onSignedOut: () => void;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [colorText, setColorText] = useState("");
  const [sizeText, setSizeText] = useState("");
  const [stock, setStock] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const colors = parseList(colorText);
  const sizes = parseList(sizeText);
  const rows = (colors.length ? colors : [undefined]).flatMap((color) =>
    (sizes.length ? sizes : [undefined]).map((size) => ({ color, size, key: `${color ?? ""}|${size ?? ""}` })),
  );
  const priceCents = Math.round(Number(price) * 100);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setProblem(null);
    const res = await api<{ name: string }>("/api/pos/manage/products", {
      method: "POST",
      body: JSON.stringify({
        name,
        priceCents,
        variants: rows.map((row) => ({ color: row.color, size: row.size, stock: Number(stock[row.key] || 0) })),
      }),
    });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setProblem(res.body.error || "Couldn't add the product");
    onCreated(res.body.name);
  };

  const field = "rounded-lg border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700";

  return (
    <form className="flex flex-col gap-3 rounded-lg border border-neutral-300 p-3 dark:border-neutral-700" onSubmit={submit}>
      <h3 className="font-semibold">New product</h3>
      <label className="flex flex-col gap-1 text-sm">
        Name
        <input className={field} maxLength={80} required value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Price ($)
        <input
          className={field}
          inputMode="decimal"
          min="0.01"
          required
          step="0.01"
          type="number"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Colours <span className="text-xs text-neutral-500">optional, comma-separated, one word each (e.g. Black, Cream, Light-Blue)</span>
        <input className={field} placeholder="No colours" value={colorText} onChange={(event) => setColorText(event.target.value)} />
      </label>
      <div className="flex flex-col gap-1 text-sm">
        <label className="flex flex-col gap-1" htmlFor="new-product-sizes">
          Sizes <span className="text-xs text-neutral-500">optional, comma-separated</span>
        </label>
        <input
          className={field}
          id="new-product-sizes"
          placeholder="No sizes"
          value={sizeText}
          onChange={(event) => setSizeText(event.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {SIZE_PRESETS.map((preset) => (
            <button
              key={preset}
              className="rounded-full border border-neutral-300 px-3 py-1 text-xs dark:border-neutral-700"
              type="button"
              onClick={() => setSizeText(preset)}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
      <fieldset className="flex flex-col gap-2 text-sm">
        <legend className="mb-1">Starting stock</legend>
        {rows.map((row) => (
          <label key={row.key} className="flex items-center gap-3">
            <span className="flex-1">{[row.color, row.size].filter(Boolean).join(" ") || "In stock"}</span>
            <input
              aria-label={`Starting stock ${[row.color, row.size].filter(Boolean).join(" ")}`}
              className="w-20 rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
              inputMode="numeric"
              min="0"
              placeholder="0"
              step="1"
              type="number"
              value={stock[row.key] ?? ""}
              onChange={(event) => setStock((all) => ({ ...all, [row.key]: event.target.value }))}
            />
          </label>
        ))}
      </fieldset>
      <p className="text-xs text-neutral-500">
        It goes on the POS straight away and stays hidden from the website. Add photos and show it online in the Studio.
      </p>
      {problem && (
        <p className="text-sm text-red-700 dark:text-red-400" role="alert">
          {problem}
        </p>
      )}
      <div className="flex gap-3">
        <button
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          disabled={busy || name.trim().length < 2 || !(priceCents > 0)}
          type="submit"
        >
          {busy ? "Adding…" : "Add product"}
        </button>
        <button className="rounded-lg border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function ManagedProductCard({
  product,
  update,
  onRemoved,
  onSignedOut,
}: {
  product: ManagedProduct;
  update: (slug: string, change: (product: ManagedProduct) => ManagedProduct) => void;
  onRemoved: (scope: "pos" | "everywhere") => void;
  onSignedOut: () => void;
}) {
  const [removing, setRemoving] = useState(false);
  const [scope, setScope] = useState<"pos" | "everywhere">("pos");
  const [price, setPrice] = useState(product.priceCents === null ? "" : (product.priceCents / 100).toFixed(2));
  const [stock, setStock] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.variants.map((v) => [v.sku, String(v.stock)])),
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const priceCents = Math.round(Number(price) * 100);
  const priceChanged = price.trim() !== "" && Number.isFinite(Number(price)) && priceCents !== product.priceCents;
  const changedStock = product.variants.filter((v) => stock[v.sku] !== String(v.stock));

  const save = async () => {
    setBusy(true);
    setMessage(null);
    const problems: string[] = [];
    let saved = 0;

    if (priceChanged) {
      const res = await api<{ priceCents: number }>("/api/pos/manage/price", {
        method: "POST",
        body: JSON.stringify({ slug: product.slug, priceCents }),
      });

      if (res.status === 401) return onSignedOut();
      if (res.ok) {
        saved += 1;
        update(product.slug, (p) => ({ ...p, priceCents: res.body.priceCents }));
      } else problems.push(res.body.error || "Couldn't save the price");
    }

    for (const variant of changedStock) {
      const newStock = Number(stock[variant.sku]);
      const res = await api<{ stock: number; details?: { currentStock?: number } }>("/api/pos/manage/stock", {
        method: "POST",
        body: JSON.stringify({ sku: variant.sku, previousStock: variant.stock, newStock }),
      });

      if (res.status === 401) return onSignedOut();
      if (res.ok) {
        saved += 1;
        update(product.slug, (p) => ({
          ...p,
          variants: p.variants.map((v) => (v.sku === variant.sku ? { ...v, stock: res.body.stock } : v)),
        }));
      } else {
        const current = res.body.details?.currentStock;

        // A sale got in first: show the real number so the owner can decide again
        if (typeof current === "number") {
          update(product.slug, (p) => ({
            ...p,
            variants: p.variants.map((v) => (v.sku === variant.sku ? { ...v, stock: current } : v)),
          }));
          setStock((all) => ({ ...all, [variant.sku]: String(current) }));
        }
        problems.push(`${variant.label || variant.sku}: ${res.body.error || "couldn't save"}`);
      }
    }

    setBusy(false);
    setMessage(problems.length > 0 ? { tone: "error", text: problems.join(" ") } : { tone: "ok", text: saved > 0 ? "Saved" : "" });
  };

  const remove = async () => {
    setBusy(true);
    setMessage(null);
    const res = await api("/api/pos/manage/products/remove", {
      method: "POST",
      body: JSON.stringify({ productId: product.productId, scope }),
    });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setMessage({ tone: "error", text: res.body.error || "Couldn't remove it" });
    setRemoving(false);
    onRemoved(scope);
  };

  return (
    <section className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <div className="flex items-center gap-3">
        {product.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="h-12 w-12 rounded object-cover" src={product.image} />
        )}
        <h3 className="flex-1 font-semibold">{product.name}</h3>
        <label className="flex items-center gap-1 text-sm">
          $
          <input
            aria-label={`Price of ${product.name}`}
            className="w-24 rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
            inputMode="decimal"
            min="0"
            placeholder="No price"
            step="0.01"
            type="number"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
      </div>
      {product.priceCents === null && (
        <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">No price yet, so it can&apos;t be sold.</p>
      )}
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {product.variants.map((variant) => (
          <li key={variant.sku} className="flex items-center gap-3">
            <span className="flex-1">
              {variant.label && variant.label !== "Default" ? variant.label : variant.sku}
              {variant.held > 0 && <span className="text-xs text-neutral-500"> · {variant.held} held for a sale in progress</span>}
            </span>
            <input
              aria-label={`Stock of ${product.name} ${variant.label}`}
              className="w-20 rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
              inputMode="numeric"
              min="0"
              step="1"
              type="number"
              value={stock[variant.sku] ?? ""}
              onChange={(event) => setStock((all) => ({ ...all, [variant.sku]: event.target.value }))}
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-3">
        <button
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          disabled={busy || (!priceChanged && changedStock.length === 0)}
          type="button"
          onClick={save}
        >
          {busy ? "Saving…" : "Save"}
        </button>
        <button
          className="ml-auto rounded-lg px-3 py-2 text-sm text-red-700 disabled:opacity-40 dark:text-red-400"
          disabled={busy}
          type="button"
          onClick={() => {
            setMessage(null);
            setRemoving((open) => !open);
          }}
        >
          Remove…
        </button>
        {message?.text && (
          <p
            className={`text-sm ${message.tone === "ok" ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
            role={message.tone === "error" ? "alert" : "status"}
          >
            {message.text}
          </p>
        )}
      </div>
      {removing && (
        <div className="mt-3 flex flex-col gap-2 rounded-lg bg-red-50 p-3 text-sm dark:bg-red-950/40">
          <p className="font-semibold">Remove {product.name}?</p>
          <label className="flex items-center gap-2">
            <input checked={scope === "pos"} name={`scope-${product.slug}`} type="radio" onChange={() => setScope("pos")} />
            From the POS only (stays on the website)
          </label>
          <label className="flex items-center gap-2">
            <input
              checked={scope === "everywhere"}
              name={`scope-${product.slug}`}
              type="radio"
              onChange={() => setScope("everywhere")}
            />
            From the POS and the online store
          </label>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Nothing is deleted: it&apos;s archived with its stock and past sales, and you can restore it any time.
          </p>
          <div className="flex gap-3">
            <button
              className="rounded-lg bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-40"
              disabled={busy}
              type="button"
              onClick={remove}
            >
              {busy ? "Removing…" : "Remove"}
            </button>
            <button
              className="rounded-lg border border-neutral-300 px-4 py-2 dark:border-neutral-700"
              type="button"
              onClick={() => setRemoving(false)}
            >
              Keep it
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// datetime-local inputs work in the owner's local time
const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const date = new Date(iso);

  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
};
const fromLocalInput = (value: string) => (value ? new Date(value).toISOString() : null);

const describeDiscount = (discount: PosDiscount) =>
  [
    discount.type === "fixed" ? `${money(Math.round(discount.value * 100))} off` : `${discount.value}% off`,
    discount.applies === "auto" ? "automatic" : "picked at the till",
    discount.minSpendCents ? `over ${money(discount.minSpendCents)}` : null,
    discount.productSlugs.length > 0 ? `${discount.productSlugs.length} product${discount.productSlugs.length === 1 ? "" : "s"}` : null,
    discount.startsAt || discount.endsAt
      ? [discount.startsAt && `from ${new Date(discount.startsAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`,
         discount.endsAt && `until ${new Date(discount.endsAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`]
          .filter(Boolean)
          .join(" ")
      : null,
    discount.isActive ? null : "off",
  ]
    .filter(Boolean)
    .join(" · ");

const NEW_DISCOUNT: PosDiscount = {
  id: "",
  name: "",
  type: "percentage",
  value: 10,
  applies: "pick",
  isActive: true,
  startsAt: null,
  endsAt: null,
  minSpendCents: null,
  productSlugs: [],
};

interface DevicePerson {
  person: PosPerson;
  /** False: switched off or removed in the Studio; their phones can't sign in */
  active: boolean;
  /** Whether you may invite or remove their phones (a manager: staff and their own only) */
  manageable: boolean;
  devices: Array<{ id: string; label: string | null; addedAt: string; lastUsedAt: string | null }>;
}

interface DeviceInvite {
  url: string;
  qr: string;
  expiresAt: string;
  person: PosPerson;
}

const ROLE_NAMES = { owner: "Owner", admin: "Admin", manager: "Manager", staff: "Staff" } as const;
const canManage = (role: PosPerson["role"] | undefined) => role === "owner" || role === "admin" || role === "manager";

const shortDate = (iso: string) => new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

/** Owner and admins: who can sign in, on which phones; invite a phone, take one away. */
function DevicesPanel({ onError, onSignedOut }: { onError: (message: string | null) => void; onSignedOut: () => void }) {
  const [people, setPeople] = useState<DevicePerson[] | null>(null);
  const [thisDevice, setThisDevice] = useState<string | null>(null);
  const [invite, setInvite] = useState<DeviceInvite | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await api<{ people: DevicePerson[]; thisDevice: string }>("/api/pos/passkey/devices");

    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't load devices");
    setPeople(res.body.people);
    setThisDevice(res.body.thisDevice);
  }, [onError, onSignedOut]);

  useEffect(() => {
    load();
  }, [load]);

  const post = async (body: Record<string, string>) => {
    setBusy(true);
    onError(null);
    const res = await api<DeviceInvite>("/api/pos/passkey/devices", { method: "POST", body: JSON.stringify(body) });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Something went wrong");

    return res.body;
  };

  if (invite) {
    return (
      <section className="flex flex-col items-center gap-3 text-center">
        <h2 className="text-lg font-semibold">Set up {invite.person.name}&apos;s phone</h2>
        <p className="max-w-sm text-sm text-neutral-500">
          On their phone, scan this or open the link, then tap Create passkey. It works once, until{" "}
          {new Date(invite.expiresAt).toLocaleTimeString([], { timeStyle: "short" })}.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element -- a data: URL made on the server */}
        <img alt={`Setup QR code for ${invite.person.name}`} className="h-56 w-56 rounded-lg bg-white p-2" src={invite.qr} />
        <button
          className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-semibold dark:border-neutral-700"
          type="button"
          onClick={() => navigator.clipboard?.writeText(invite.url)}
        >
          Copy link
        </button>
        <p className="max-w-sm text-xs text-neutral-500">Only send the link to them directly: whoever opens it first gets the passkey.</p>
        <button
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-neutral-900"
          type="button"
          onClick={async () => {
            setInvite(null);
            await load();
          }}
        >
          Done
        </button>
      </section>
    );
  }

  if (!people) return <p className="text-sm text-neutral-500">Loading…</p>;

  return (
    <div className="flex flex-col gap-4">
      {people.map(({ person, active, manageable, devices }) => (
        <section key={person.key} className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">
              {person.name}{" "}
              <span className="text-sm font-normal text-neutral-500">
                · {ROLE_NAMES[person.role]}
                {active ? "" : " · switched off"}
              </span>
            </h2>
            {active && manageable && (
              <button
                className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-semibold disabled:opacity-50 dark:border-neutral-700"
                disabled={busy}
                type="button"
                onClick={async () => {
                  const made = await post({ invite: person.key });

                  if (made) setInvite(made);
                }}
              >
                Invite device
              </button>
            )}
          </div>
          {devices.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-500">No devices yet.</p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2">
              {devices.map((device) => (
                <li key={device.id} className="flex items-center justify-between gap-2 text-sm">
                  <span>
                    {device.label || "Phone"}
                    {device.id === thisDevice && <span className="ml-1 text-neutral-500">(this one)</span>}
                    <span className="block text-xs text-neutral-500">
                      Added {shortDate(device.addedAt)}
                      {device.lastUsedAt ? ` · last used ${shortDate(device.lastUsedAt)}` : ""}
                    </span>
                  </span>
                  {manageable &&
                    device.id !== thisDevice &&
                    (confirming === device.id ? (
                      <span className="flex gap-2">
                        <button
                          className="rounded-lg bg-red-600 px-3 py-1.5 font-semibold text-white disabled:opacity-50"
                          disabled={busy}
                          type="button"
                          onClick={async () => {
                            setConfirming(null);
                            if (await post({ remove: device.id })) await load();
                          }}
                        >
                          Remove
                        </button>
                        <button className="px-2 py-1.5 text-neutral-500" type="button" onClick={() => setConfirming(null)}>
                          Keep
                        </button>
                      </span>
                    ) : (
                      <button
                        className="rounded-lg border border-neutral-300 px-3 py-1.5 font-semibold dark:border-neutral-700"
                        type="button"
                        onClick={() => setConfirming(device.id)}
                      >
                        Remove…
                      </button>
                    ))}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p className="text-xs text-neutral-500">
        A removed phone is signed out at once. Switching someone off in the Studio → Store Setup → POS blocks all their phones. Managers
        can change staff phones and their own; the rest are changed by the owner or an admin, or in the Studio → Store Setup →
        POS → Devices (also the way back in if every phone is lost).
      </p>
    </div>
  );
}

function DiscountsPanel({ onError, onSignedOut }: { onError: (message: string | null) => void; onSignedOut: () => void }) {
  const [discounts, setDiscounts] = useState<PosDiscount[] | null>(null);
  const [products, setProducts] = useState<Array<{ slug: string; name: string }>>([]);
  const [editing, setEditing] = useState<PosDiscount | null>(null);

  const load = useCallback(async () => {
    const res = await api<{ discounts: PosDiscount[] }>("/api/pos/manage/discounts");

    if (res.status === 401) return onSignedOut();
    if (!res.ok) return onError(res.body.error || "Couldn't load discounts");
    setDiscounts(res.body.discounts);
  }, [onError, onSignedOut]);

  useEffect(() => {
    load();
    (async () => {
      const res = await api<{ products: Array<{ slug: string; name: string }> }>("/api/pos/manage");

      if (res.ok) setProducts(res.body.products.map(({ slug, name }) => ({ slug, name })));
    })();
  }, [load]);

  if (editing) {
    return (
      <DiscountForm
        discount={editing}
        products={products}
        onDone={async () => {
          setEditing(null);
          await load();
        }}
        onSignedOut={onSignedOut}
      />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        className="self-start rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-neutral-900"
        type="button"
        onClick={() => setEditing(NEW_DISCOUNT)}
      >
        New discount
      </button>
      {!discounts && <p className="text-sm text-neutral-500">Loading…</p>}
      {discounts?.length === 0 && <p className="text-sm text-neutral-500">No discounts yet.</p>}
      <ul className="flex flex-col gap-2">
        {discounts?.map((discount) => (
          <li key={discount.id}>
            <button
              className="w-full rounded-lg border border-neutral-200 p-3 text-left dark:border-neutral-800"
              type="button"
              onClick={() => setEditing(discount)}
            >
              <span className="font-semibold">{discount.name}</span>
              <span className="block text-xs text-neutral-500">{describeDiscount(discount)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-neutral-500">
        In-person sales only. One discount per sale: the best automatic one, or the one staff pick if it&apos;s worth more.
        Your 5% fee stays on the full price. Also editable in the Studio → Store Setup → POS Discounts.
      </p>
    </div>
  );
}

function DiscountForm({
  discount,
  products,
  onDone,
  onSignedOut,
}: {
  discount: PosDiscount;
  products: Array<{ slug: string; name: string }>;
  onDone: () => Promise<void>;
  onSignedOut: () => void;
}) {
  const [form, setForm] = useState({
    name: discount.name,
    type: discount.type,
    value: String(discount.value),
    applies: discount.applies,
    isActive: discount.isActive,
    startsAt: toLocalInput(discount.startsAt),
    endsAt: toLocalInput(discount.endsAt),
    minSpend: discount.minSpendCents ? (discount.minSpendCents / 100).toFixed(2) : "",
    productSlugs: discount.productSlugs,
  });
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setProblem(null);
    const res = await api("/api/pos/manage/discounts", {
      method: "POST",
      body: JSON.stringify({
        id: discount.id || undefined,
        name: form.name,
        type: form.type,
        value: Number(form.value),
        applies: form.applies,
        isActive: form.isActive,
        startsAt: fromLocalInput(form.startsAt),
        endsAt: fromLocalInput(form.endsAt),
        minSpendCents: form.minSpend.trim() ? Math.round(Number(form.minSpend) * 100) : null,
        productSlugs: form.productSlugs,
      }),
    });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setProblem(res.body.error || "Couldn't save the discount");
    await onDone();
  };

  const remove = async () => {
    setBusy(true);
    const res = await api(`/api/pos/manage/discounts?id=${encodeURIComponent(discount.id)}`, { method: "DELETE" });

    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setProblem(res.body.error || "Couldn't delete the discount");
    await onDone();
  };

  const field = "rounded border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700";

  return (
    <form className="flex flex-col gap-3 text-sm" onSubmit={save}>
      <h2 className="text-base font-semibold">{discount.id ? "Edit discount" : "New discount"}</h2>
      <label className="flex flex-col gap-1">
        Name (shown at the till and on the receipt)
        <input className={field} maxLength={60} placeholder="e.g. Friends 10%" value={form.name} onChange={(e) => set("name", e.target.value)} />
      </label>
      <div className="flex flex-wrap gap-3">
        <label className="flex flex-col gap-1">
          Type
          <select className={field} value={form.type} onChange={(e) => set("type", e.target.value as PosDiscount["type"])}>
            <option value="percentage">Percent off</option>
            <option value="fixed">Dollars off</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          {form.type === "percentage" ? "Percent" : "Dollars"}
          <input className={`${field} w-24`} inputMode="decimal" min="0" step="0.01" type="number" value={form.value} onChange={(e) => set("value", e.target.value)} />
        </label>
        <label className="flex flex-col gap-1">
          Minimum spend ($, optional)
          <input className={`${field} w-28`} inputMode="decimal" min="0" step="0.01" type="number" value={form.minSpend} onChange={(e) => set("minSpend", e.target.value)} />
        </label>
      </div>
      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1">How it&apos;s applied</legend>
        <label className="flex items-center gap-2">
          <input checked={form.applies === "pick"} name="applies" type="radio" onChange={() => set("applies", "pick")} />
          Staff pick it at the till
        </label>
        <label className="flex items-center gap-2">
          <input checked={form.applies === "auto"} name="applies" type="radio" onChange={() => set("applies", "auto")} />
          Automatically, to every in-person sale it fits
        </label>
      </fieldset>
      <div className="flex flex-wrap gap-3">
        <label className="flex flex-col gap-1">
          Starts (optional, e.g. an event)
          <input className={field} type="datetime-local" value={form.startsAt} onChange={(e) => set("startsAt", e.target.value)} />
        </label>
        <label className="flex flex-col gap-1">
          Ends (optional)
          <input className={field} type="datetime-local" value={form.endsAt} onChange={(e) => set("endsAt", e.target.value)} />
        </label>
      </div>
      <fieldset>
        <legend className="mb-1">Only these products (none ticked = every product)</legend>
        <div className="grid max-h-48 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2">
          {products.map((product) => (
            <label key={product.slug} className="flex items-center gap-2">
              <input
                checked={form.productSlugs.includes(product.slug)}
                type="checkbox"
                onChange={(e) =>
                  set(
                    "productSlugs",
                    e.target.checked ? [...form.productSlugs, product.slug] : form.productSlugs.filter((slug) => slug !== product.slug),
                  )
                }
              />
              {product.name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex items-center gap-2">
        <input checked={form.isActive} type="checkbox" onChange={(e) => set("isActive", e.target.checked)} />
        On
      </label>
      {problem && (
        <p className="text-red-700 dark:text-red-400" role="alert">
          {problem}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-lg bg-neutral-900 px-4 py-2 font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          disabled={busy}
          type="submit"
        >
          {busy ? "Saving…" : "Save"}
        </button>
        <button className="underline" disabled={busy} type="button" onClick={() => onDone()}>
          Cancel
        </button>
        {discount.id &&
          (confirmDelete ? (
            <span className="flex items-center gap-2">
              Delete this discount? Past sales keep theirs.
              <button className="font-semibold text-red-700 underline dark:text-red-400" disabled={busy} type="button" onClick={remove}>
                Delete
              </button>
              <button className="underline" type="button" onClick={() => setConfirmDelete(false)}>
                Keep
              </button>
            </span>
          ) : (
            <button className="ml-auto text-red-700 underline dark:text-red-400" type="button" onClick={() => setConfirmDelete(true)}>
              Delete
            </button>
          ))}
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Header icons (drawn here, no icon library). The label is read out and shown as a tooltip.
// ---------------------------------------------------------------------------

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-200 dark:text-neutral-200 dark:hover:bg-neutral-800"
      title={label}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function TabButton({
  label,
  active = false,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      aria-current={active ? "page" : undefined}
      className={`flex h-16 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
        active ? "text-neutral-900" : "text-neutral-500"
      }`}
      type="button"
      onClick={onClick}
    >
      {children}
      {label}
    </button>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

const BackIcon = () => (
  <Icon>
    <path d="M19 12H5" />
    <path d="M12 19l-7-7 7-7" />
  </Icon>
);

// A shopping bag: the till
const TillIcon = () => (
  <Icon>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </Icon>
);

// A clock with a turning-back arrow
const HistoryIcon = () => (
  <Icon>
    <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l3 2" />
  </Icon>
);

// Sliders: settings, prices, stock
const AdminIcon = () => (
  <Icon>
    <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
    <circle cx="15" cy="6" r="2" />
    <circle cx="9" cy="12" r="2" />
    <circle cx="17" cy="18" r="2" />
  </Icon>
);

// A person with swap arrows
const SwitchPersonIcon = () => (
  <Icon>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 10h6l-2-2M22 14h-6l2 2" />
  </Icon>
);
