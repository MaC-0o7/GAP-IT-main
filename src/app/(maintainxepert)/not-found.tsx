"use client";

import Link from "next/link";
import { brand } from "@/lib/maintainxepert/brand";
import { BrandLogo } from "@/components/maintainxepert/BrandLogo";
import { LogoLink } from "@/components/LogoLink";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";
import { LanguageSelector } from "@/components/maintainxepert/LanguageSelector";
export default function NotFound() {
  const { t } = useLocale();
  return <main className="error-page"><div className="error-page-actions"><LanguageSelector /></div><LogoLink alternateHref="/" href="/maintainxepert" className="brand-lockup error-brand"><span className="brand-symbol"><BrandLogo alt="" className="brand-logo" /></span><b className="brand-name">{brand.tagline}</b></LogoLink><strong className="error-code">404</strong><h1>{t("This page isn’t in the system.")}</h1><p>{t("Check the address or head back to your workspace.")}</p><Link className="btn btn-primary" href="/maintainxepert">{t("Back to Home")}</Link></main>;
}
