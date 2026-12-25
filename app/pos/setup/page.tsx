import type { Metadata } from "next";

import { PasskeySetup } from "@/components/pos/passkey-setup";

export const metadata: Metadata = {
  title: "Set up POS sign-in",
  robots: { index: false, follow: false },
  // The invite code is in the link's # part; never pass the page on as a referrer
  referrer: "no-referrer",
};

// Opened from an owner's invite (POS Admin → Devices, or the Studio): creates this phone's passkey
export default function PosSetupPage() {
  return <PasskeySetup />;
}
