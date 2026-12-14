"use client";

import { useEffect, useMemo, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { CheckoutProvider, ExpressCheckoutElement, PaymentElement, useCheckout } from "@stripe/react-stripe-js";

/**
 * The customer's side of a POS QR payment (/pos/pay/<order id>): the sale's
 * Checkout Session (custom mode, lib/pos/qr.ts) rendered with Stripe Elements.
 * One Apple Pay / Google Pay button up top; a card form below for phones
 * without a wallet. Paying goes to /pos/thanks; the POS screen sees it by
 * polling or the Stripe webhook.
 */

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

/** How often the page asks whether staff cancelled the sale */
const STATUS_POLL_MS = 3000;

export function PosPayPage({
  orderId,
  clientSecret,
  orderNumber,
}: {
  orderId: string;
  clientSecret: string;
  orderNumber: string;
}) {
  const closed = useSaleClosed(orderId);

  const options = useMemo(
    () => ({
      fetchClientSecret: async () => clientSecret,
      elementsOptions: { appearance: { theme: "stripe" as const, variables: { colorPrimary: "#171717", borderRadius: "10px" } } },
    }),
    [clientSecret],
  );

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-5 bg-white px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-neutral-900">
      <header className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Grail Seekers</p>
        <p className="text-xs text-neutral-400">{orderNumber}</p>
      </header>
      {closed ? (
        <section className="flex flex-1 flex-col items-center justify-center gap-3 pb-24 text-center" role="status">
          <p className="text-2xl font-bold">This payment was cancelled</p>
          <p className="text-neutral-600">You haven&apos;t been charged. Ask at the table for a new QR code.</p>
        </section>
      ) : (
        <CheckoutProvider options={options} stripe={stripePromise}>
          <PayForm />
        </CheckoutProvider>
      )}
    </main>
  );
}

/**
 * Watches the sale (GET /api/pos/pay/<id>/status) so the page closes when
 * staff cancel it or its time runs out, and moves on if it was paid elsewhere.
 */
function useSaleClosed(orderId: string) {
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed) return;

    let stopped = false;

    const check = async () => {
      try {
        const res = await fetch(`/api/pos/pay/${orderId}/status`, { cache: "no-store" });

        if (!res.ok || stopped) return;

        const { status } = (await res.json()) as { status: string };

        if (status === "closed") setClosed(true);
        if (status === "paid") window.location.replace("/pos/thanks");
      } catch {
        // Offline for a moment: ask again on the next tick
      }
    };

    const timer = setInterval(check, STATUS_POLL_MS);
    // Phones pause timers in the background: check as soon as the page is back
    const onVisible = () => document.visibilityState === "visible" && check();

    document.addEventListener("visibilitychange", onVisible);

    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [orderId, closed]);

  return closed;
}

function PayForm() {
  const checkout = useCheckout();
  const [wallet, setWallet] = useState<"checking" | "yes" | "no">("checking");
  const [cardOpen, setCardOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const discount = checkout.discountAmounts?.[0];
  const showCard = cardOpen || wallet === "no";

  async function payByCard(event: React.FormEvent) {
    event.preventDefault();
    setPaying(true);
    setError(null);

    // Goes to the thanks page on success
    const result = await checkout.confirm({ email: email.trim() });

    if (result.type === "error") setError(result.error.message);
    setPaying(false);
  }

  return (
    <>
      <section className="text-center">
        <p className="text-5xl font-bold tracking-tight">{checkout.total.total.amount}</p>
        <ul className="mt-4 space-y-1 text-sm text-neutral-600">
          {checkout.lineItems.map((line) => (
            <li key={line.id} className="flex justify-between gap-3">
              <span className="text-left">
                {line.quantity > 1 && `${line.quantity} × `}
                {line.name}
              </span>
              <span>{line.subtotal.amount}</span>
            </li>
          ))}
          {discount && (
            <li className="flex justify-between gap-3 text-green-700">
              <span>{discount.displayName}</span>
              <span>−{discount.amount}</span>
            </li>
          )}
        </ul>
      </section>

      {/* Apple Pay on iPhone, Google Pay on Android, when the phone has it set up */}
      <div className={wallet === "no" ? "hidden" : "min-h-14"}>
        <ExpressCheckoutElement
          options={{
            buttonHeight: 55,
            buttonType: { applePay: "plain", googlePay: "plain" },
            paymentMethods: { applePay: "auto", googlePay: "auto", amazonPay: "never", link: "never", paypal: "never" },
          }}
          onConfirm={async (event) => {
            setError(null);
            const result = await checkout.confirm({ expressCheckoutConfirmEvent: event });

            if (result.type === "error") setError(result.error.message);
          }}
          onReady={({ availablePaymentMethods }) =>
            setWallet(availablePaymentMethods?.applePay || availablePaymentMethods?.googlePay ? "yes" : "no")
          }
        />
      </div>
      {wallet === "checking" && <p className="text-center text-sm text-neutral-400">Loading…</p>}

      {wallet === "yes" && !cardOpen && (
        <button className="text-sm text-neutral-600 underline" type="button" onClick={() => setCardOpen(true)}>
          Pay by card instead
        </button>
      )}

      {showCard && (
        <form className="flex flex-col gap-3" onSubmit={payByCard}>
          <label className="flex flex-col gap-1 text-sm">
            Email (for your receipt)
            <input
              required
              autoComplete="email"
              className="rounded-[10px] border border-neutral-300 px-3 py-3 text-base"
              inputMode="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <PaymentElement options={{ layout: "tabs", wallets: { applePay: "never", googlePay: "never", link: "never" } }} />
          <button
            className="rounded-[10px] bg-neutral-900 py-4 text-lg font-semibold text-white disabled:opacity-50"
            // Not checkout.canConfirm: it stays false until the email is sent, which
            // confirm() does. Stripe checks the card fields on confirm.
            disabled={paying}
            type="submit"
          >
            {paying ? "Paying…" : `Pay ${checkout.total.total.amount}`}
          </button>
        </form>
      )}

      {error && (
        <p className="text-center text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <p className="mt-auto text-center text-xs text-neutral-400">Secure payment by Stripe</p>
    </>
  );
}
