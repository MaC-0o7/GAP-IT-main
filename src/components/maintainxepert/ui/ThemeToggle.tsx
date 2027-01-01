"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";

export function ThemeToggle({ theme, setTheme }: { theme: string; setTheme: (value: string) => void }) {
  const { t } = useLocale();
  const [dark, setDark] = useState(theme === "dark");
  useEffect(() => {
    setDark(theme === "dark" || (theme === "system" && document.documentElement.dataset.theme === "dark"));
  }, [theme]);
  return <button
    type="button"
    className="theme-toggle-button"
    aria-label={t(`Switch to ${dark ? "light" : "dark"} theme`)}
    aria-pressed={dark}
    title={t(`Switch to ${dark ? "light" : "dark"} theme`)}
    onClick={() => setTheme(dark ? "light" : "dark")}
  >{dark ? <IconSun size={18} /> : <IconMoon size={18} />}</button>;
}
