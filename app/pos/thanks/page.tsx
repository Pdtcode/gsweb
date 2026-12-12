import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false, follow: false },
};

// Where customers land after paying a POS QR code on their phone
export default function PosThanksPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-neutral-50 p-6 text-center text-neutral-900">
      <p className="text-5xl font-bold text-green-700">Paid ✓</p>
      <p className="text-lg">Thank you! Show this screen at the table to collect your items.</p>
    </main>
  );
}
