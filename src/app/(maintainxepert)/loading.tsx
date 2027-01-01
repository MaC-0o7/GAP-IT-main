"use client";

import { brand } from "@/lib/maintainxepert/brand";
import { BrandLogo } from "@/components/maintainxepert/BrandLogo";
import { LogoLink } from "@/components/LogoLink";
import { LatticeLoader } from "@/components/maintainxepert/reactbits/LatticeLoader";
import { LanguageSelector } from "@/components/maintainxepert/LanguageSelector";

export default function Loading() {
  return <main className="workspace-loading"><div className="loading-brand-stack"><LanguageSelector /><LogoLink alternateHref="/" href="/maintainxepert" className="brand-lockup"><span className="brand-symbol"><BrandLogo alt="" className="brand-logo" /></span><b className="brand-name">{brand.tagline}</b></LogoLink><LatticeLoader /></div></main>;
}
