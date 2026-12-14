"use client";

import { usePathname } from "next/navigation";

import SiteProtection from "@/components/site-protection";

/**
 * The storefront's frame: password gate, Spend & Save banner, navbar and
 * footer. The POS (/pos) gets none of it: staff sign in with the POS PIN, and
 * the screen is the whole phone.
 */
export function StorefrontChrome({
  children,
  banner,
  navbar,
  footer,
  gateEnabled,
  requiredKey,
}: {
  children: React.ReactNode;
  banner: React.ReactNode;
  navbar: React.ReactNode;
  footer: React.ReactNode;
  gateEnabled: boolean;
  requiredKey: string | null;
}) {
  const pathname = usePathname();

  if (pathname === "/pos" || pathname?.startsWith("/pos/")) return <>{children}</>;

  return (
    <SiteProtection enabled={gateEnabled} requiredKey={requiredKey}>
      <div className="relative flex min-h-dvh flex-col">
        {banner}
        {navbar}
        <div className="relative flex flex-1 flex-col">
          <main className="container mx-auto max-w-7xl pt-4 px-6 flex-grow">{children}</main>
          {footer}
        </div>
      </div>
    </SiteProtection>
  );
}
