"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoLink } from "@/components/LogoLink";
import { BrandLogo as GapBrandLogo } from "@/components/ui/sidebar";
import { BrandLogo as MaintainBrandLogo } from "@/components/maintainxepert/BrandLogo";

export function GlobalNotFoundContent() {
  const pathname = usePathname() ?? "/";
  const isMaintainXpert = pathname.startsWith("/maintainxepert");
  const homeHref = isMaintainXpert ? "/maintainxepert" : "/";

  return (
    <main className="global-not-found">
      <section className="global-not-found-card">
        <LogoLink
          alternateHref={isMaintainXpert ? "/" : "/maintainxepert/login"}
          aria-label={isMaintainXpert ? "MaintainXpert home" : "GAP-IT home"}
          className="global-not-found-logo"
          href={homeHref}
        >
          {isMaintainXpert ? (
            <MaintainBrandLogo alt="MaintainXpert" />
          ) : (
            <GapBrandLogo className="global-gap-logo" />
          )}
        </LogoLink>
        <p className="global-not-found-code">404</p>
        <h1>{isMaintainXpert ? "This page isn’t in the system." : "Page not found"}</h1>
        <p>Check the address or return to the home page.</p>
        <Link className="global-not-found-home" href={homeHref}>
          Back to home
        </Link>
      </section>
    </main>
  );
}
