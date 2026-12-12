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
};

export default function PosPage() {
  return <PosApp />;
}
