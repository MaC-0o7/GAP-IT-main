"use client";

import { useEffect } from "react";
import Link from "next/link";
import { brand } from "@/lib/maintainxepert/brand";
import { BrandLogo } from "@/components/maintainxepert/BrandLogo";
import { LogoLink } from "@/components/LogoLink";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";
import { LanguageSelector } from "@/components/maintainxepert/LanguageSelector";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLocale();
  useEffect(() => { console.error(error); }, [error]);
  return <main className="error-page"><div className="error-page-actions"><LanguageSelector /></div><LogoLink alternateHref="/" href="/maintainxepert" className="brand-lockup error-brand"><span className="brand-symbol"><BrandLogo alt="" className="brand-logo" /></span><b className="brand-name">{brand.tagline}</b></LogoLink><strong className="error-code">{t("Error")}</strong><h1>{t("Something went wrong.")}</h1><p>{t("Your workspace data is safe. You can try again or return home.")}</p><div className="error-actions"><button className="btn btn-secondary" onClick={reset}>{t("Try again")}</button><Link className="btn btn-primary" href="/maintainxepert">{t("Back to Home")}</Link></div></main>;
}
