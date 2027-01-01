"use client";

import { useLocale, languageOptions } from "@/lib/maintainxepert/i18n/locale";

export function LanguageSelector({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <label className={`language-selector ${className}`}>
      <span className="sr-only">{t("language.selector")}</span>
      <select aria-label={t("language.selector")} value={locale} onChange={(event) => {
        const selected = languageOptions.find(({ code }) => code === event.target.value);
        if (selected) setLocale(selected.code);
      }}>
        {languageOptions.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
      </select>
    </label>
  );
}
