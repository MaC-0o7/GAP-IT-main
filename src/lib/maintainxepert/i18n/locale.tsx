"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { dictionary as english, type TranslationKey } from "./en";
import { dictionary as telugu } from "./te";
import { dictionary as hindi } from "./hi";
import { dictionary as tamil } from "./ta";
import { dictionary as kannada } from "./kn";
import { dictionary as malayalam } from "./ml";

export const locales = ["en", "te", "hi", "ta", "kn", "ml"] as const;
export type Locale = (typeof locales)[number];

export const languageOptions: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
];

const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  en: english,
  te: telugu,
  hi: hindi,
  ta: tamil,
  kn: kannada,
  ml: malayalam,
};

export function translate(locale: Locale, key: string, values: Record<string, string | number> = {}) {
  const text = dictionaries[locale][key as TranslationKey] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, values?: Record<string, string | number>) => string;
  formatDate: (value: Date | string, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("maintainxpert-locale");
      if (saved && locales.includes(saved as Locale)) setLocaleState(saved as Locale);
    } catch (error) {
      console.error("Could not read the saved language preference.", error);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const key =
      pathname === "/maintainxepert"
        ? "meta.homeTitle"
        : pathname.startsWith("/maintainxepert/login")
          ? "meta.loginTitle"
          : "meta.workspaceTitle";
    document.title = translate(locale, key);
  }, [locale, pathname]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("maintainxpert-locale", next);
    } catch (error) {
      console.error("Could not save the language preference.", error);
    }
  }, []);

  const t = useCallback((key: string, values?: Record<string, string | number>) => translate(locale, key, values), [locale]);
  const formatDate = useCallback((value: Date | string, options?: Intl.DateTimeFormatOptions) => {
    if (typeof value === "string") {
      const relative = value.trim().match(/^(\d+)\s*([mhd])\s*ago$/i);
      if (relative) {
        const amount = Number(relative[1]);
        const unit = relative[2].toLowerCase() === "m" ? "minute" : relative[2].toLowerCase() === "h" ? "hour" : "day";
        return new Intl.RelativeTimeFormat(locale, { numeric: "always" }).format(-amount, unit);
      }
    }
    const date = value instanceof Date ? value : new Date(value);
    if (!Number.isFinite(date.getTime())) {
      console.error("Cannot format invalid date value.", value);
      return String(value);
    }
    return new Intl.DateTimeFormat(locale, options ?? { year: "numeric", month: "short", day: "numeric" }).format(date);
  }, [locale]);
  const formatNumber = useCallback((value: number, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, options).format(value), [locale]);
  const context = useMemo(() => ({ locale, setLocale, t, formatDate, formatNumber }), [locale, setLocale, t, formatDate, formatNumber]);

  return <LocaleContext.Provider value={context}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used within LocaleProvider.");
  return value;
}
