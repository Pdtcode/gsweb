import type { Metadata, Viewport } from "next";

import { PosApp } from "@/components/pos/pos-app";

export const metadata: Metadata = {
  title: "POS",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  // Lets the bottom bar sit above the iPhone home indicator (env(safe-area-inset-bottom))
  viewportFit: "cover",
};

export default function PosPage() {
  return <PosApp />;
}
