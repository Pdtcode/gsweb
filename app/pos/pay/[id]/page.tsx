import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PosPayPage as PayForm } from "@/components/pos/pay-page";
import { DualSyncService } from "@/lib/dualSyncService";
import { prismaWrite } from "@/lib/prismaClient";
import { posStripe } from "@/lib/pos/http";
import { openQrPayment } from "@/lib/pos/qr";
import { stripeCheckoutGateway } from "@/lib/pos/stripe-gateway";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pay",
  robots: { index: false, follow: false },
};

// The short link in a POS QR code, opened on the customer's phone: our pay
// page (Apple Pay / Google Pay first) while the payment is open.
export default async function PosPayPage({ params }: { params: Promise<{ id: string }> }) {
  const result = await openQrPayment(
    {
      db: prismaWrite,
      checkout: stripeCheckoutGateway(posStripe()),
      onPaid: async (orderId) => {
        await DualSyncService.syncExistingOrderToSanity(orderId);
      },
    },
    (await params).id,
  );

  if (result.kind === "pay") {
    return <PayForm clientSecret={result.clientSecret} orderId={(await params).id} orderNumber={result.orderNumber} />;
  }
  if (result.kind === "redirect") redirect(result.url);
  if (result.kind === "paid") redirect("/pos/thanks");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-neutral-50 p-6 text-center text-neutral-900">
      <p className="text-2xl font-bold">This payment is closed</p>
      <p>It was cancelled or has expired. Ask at the table for a new QR code.</p>
    </main>
  );
}
