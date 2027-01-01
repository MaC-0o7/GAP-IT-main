"use client";

import Link from "next/link";
import { IconArrowUpRight, IconTool, IconActivity } from "@tabler/icons-react";
import { brand } from "@/lib/maintainxepert/brand";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";
import { LanguageSelector } from "@/components/maintainxepert/LanguageSelector";
import { ThemeToggle } from "@/components/maintainxepert/ui/ThemeToggle";
import { BrandLogo } from "@/components/maintainxepert/BrandLogo";
import { LogoLink } from "@/components/LogoLink";
import { PrismBackground } from "@/components/maintainxepert/effects/prism-background";
import { FeatureCards } from "@/components/maintainxepert/FeatureCards";
import { useEffect, useState } from "react";

export default function HomePage() {
  const { t, locale, formatDate, formatNumber } = useLocale();
  const [theme, setTheme] = useState("system");
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.themeChoice || "system");
    setCurrentTime(new Date());
  }, []);
  const changeTheme = (value: string) => {
    setTheme(value);
    document.documentElement.dataset.themeChoice = value;
    document.documentElement.dataset.theme = value === "dark" || (value === "system" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    try { localStorage.setItem("equipexpert-theme", value); } catch { /* Theme remains active for this visit. */ }
  };
  return <main className="landing">
    <PrismBackground />
    <header className="landing-header">
      <LogoLink alternateHref="/" href="/maintainxepert" className="brand-lockup"><span className="brand-symbol"><BrandLogo alt="" className="brand-logo" /></span><b className="brand-name">{brand.tagline}</b></LogoLink>
      <div className="landing-actions"><LanguageSelector /><ThemeToggle theme={theme} setTheme={changeTheme} /><Link href="/maintainxepert/login" className="btn btn-primary">{t("Log in")} <IconArrowUpRight size={17} /></Link></div>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow home-enter home-enter-1"><span className="eyebrow-dot" />{t("home.eyebrow")}</span>
        <h1 className="home-enter home-enter-2">{t("home.headline")}<br /><span>{t("home.headlineAccent")}</span></h1>
        <p>{t("home.description")}</p>
        <Link className="btn btn-primary hero-cta" href="/maintainxepert/login">{t("home.cta")} <IconArrowUpRight size={18} /></Link>
        <div className="hero-proof"><div className="proof-avatars"><span>AM</span><span>JL</span><span>SR</span></div><p>{t("Designed for the people who keep things moving.")}</p></div>
      </div>
      <div className="hero-visual home-enter home-enter-3">
        <div className="visual-top"><span className="visual-dot" /> {t("LIVE FACILITY OVERVIEW")} <span className="visual-date">{currentTime ? `${formatDate(currentTime, { month: "short", day: "numeric" })} · ${new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }).format(currentTime)}` : "\u00a0"}</span></div>
        <div className="visual-heading"><div><span className="muted">{t("Good morning, Alex")}</span><h2>{t("Operations at a glance")}</h2></div><span className="visual-shift">{t("Day shift")}</span></div>
        <div className="visual-kpis"><div><span>{t("Active assets")}</span><b>{formatNumber(248)}</b><small className="positive">{t("+{value}% this month", { value: formatNumber(4.8, { minimumFractionDigits: 1 }) })}</small></div><div><span>{t("Open work orders")}</span><b>{formatNumber(18)}</b><small className="warning">{t("{count} due today", { count: formatNumber(4) })}</small></div><div><span>{t("Uptime")}</span><b>{formatNumber(96.4, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</b><small className="positive">{t("+{value}% this week", { value: formatNumber(1.2, { minimumFractionDigits: 1 }) })}</small></div></div>
        <div className="visual-work"><div className="visual-work-title"><span>{t("Priority work orders")}</span><span>{t("View all")} <IconArrowUpRight size={13} /></span></div>
          {[["HP-02", "Hydraulic Press 02", "Quarterly inspection", "Due today", "amber"], ["CV-04", "Conveyor Line 4", "Replace drive belt", "In progress", "blue"], ["AC-A", "Air Compressor A", "Pressure fluctuation", "Critical", "red"]].map((item) => <div className="visual-row" key={item[0]}><span className="visual-asset">{item[0]}</span><span className="visual-order"><b>{item[1]}</b><small>{t(item[2])}</small></span><span className={`visual-status ${item[4]}`}>{t(item[3])}</span></div>)}
        </div>
        <div className="visual-foot"><span><IconActivity size={15} /> {t("All systems monitored")}</span><span>{t("Synced just now")}</span></div>
      </div>
    </section>
    <FeatureCards />
    <footer className="landing-footer"><span><span className="brand-name">{brand.name}</span> <span aria-hidden="true">·</span> {brand.tagline}</span><span><IconTool size={15} /> {t("Equipment care, made clear.")}</span></footer>
  </main>;
}
