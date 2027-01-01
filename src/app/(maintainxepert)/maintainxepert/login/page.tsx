"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconArrowLeft, IconEye, IconEyeOff } from "@tabler/icons-react";
import { FormEvent, useEffect, useState } from "react";
import { brand } from "@/lib/maintainxepert/brand";
import { getLoginCredentials, type Role } from "@/lib/maintainxepert/data";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";
import { LanguageSelector } from "@/components/maintainxepert/LanguageSelector";
import { BorderGlow } from "@/components/maintainxepert/reactbits/BorderGlow";
import { Button } from "@/components/maintainxepert/ui/Button";
import { ThemeToggle } from "@/components/maintainxepert/ui/ThemeToggle";
import { BrandLogo } from "@/components/maintainxepert/BrandLogo";
import { LogoLink } from "@/components/LogoLink";
import { PrismBackground } from "@/components/maintainxepert/effects/prism-background";

const roles: Role[] = ["Admin", "Manager", "Technician", "Operator"];
const roleLogin: Record<Role, string> = { Admin: "admin", Manager: "manager", Technician: "technician", Operator: "operator" };

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLocale();
  const [role, setRole] = useState<Role>("Admin");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [theme, setTheme] = useState("system");
  useEffect(() => {
    setTheme(document.documentElement.dataset.themeChoice || "system");
    try { const u = JSON.parse(localStorage.getItem("equipexpert-session") || "null"); if (u?.role) router.replace("/maintainxepert/workspace"); } catch { /* Login remains available if session storage is malformed. */ }
    try { setLockedUntil(Number(localStorage.getItem("equipexpert-lockout") || "0")); } catch { setLockedUntil(0); }
  }, [router]);
  const changeTheme = (value: string) => {
    setTheme(value);
    document.documentElement.dataset.themeChoice = value;
    document.documentElement.dataset.theme = value === "dark" || (value === "system" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    try { localStorage.setItem("equipexpert-theme", value); } catch { /* Theme remains active for this visit. */ }
  };
  const chooseRole = (nextRole: Role) => { setRole(nextRole); setUsername(roleLogin[nextRole]); setPassword(""); setError(""); };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (Date.now() < lockedUntil) { setError(t("auth.lockout")); return; }
    const account = getLoginCredentials()[username.trim().toLowerCase()];
    if (!account || account.password !== password || account.role !== role) {
      setError(t("auth.wrongPassword"));
      setShake(true); window.setTimeout(() => setShake(false), 420);
      const attempts = Number(sessionStorage.getItem("equipexpert-attempts") || "0") + 1;
      if (attempts >= 5) {
        const until = Date.now() + 30_000;
        setLockedUntil(until);
        try { localStorage.setItem("equipexpert-lockout", String(until)); } catch { /* In-memory lockout remains active. */ }
        sessionStorage.setItem("equipexpert-attempts", "0");
        setError(t("auth.lockout"));
      } else sessionStorage.setItem("equipexpert-attempts", String(attempts));
      return;
    }
    try {
      localStorage.setItem("equipexpert-session", JSON.stringify({ username, name: account.name, role: account.role }));
      localStorage.removeItem("equipexpert-lockout");
      sessionStorage.removeItem("equipexpert-attempts");
    } catch {
      setError(t("Local storage is unavailable. Enable it to use the demo workspace."));
      return;
    }
    router.push("/maintainxepert/workspace");
  };
  return <main className="login-page">
    <PrismBackground />
    <header className="login-top"><LogoLink alternateHref="/" href="/maintainxepert" className="brand-lockup"><span className="brand-symbol"><BrandLogo alt="" className="brand-logo" /></span><b className="brand-name">{brand.tagline}</b></LogoLink><div className="login-top-actions"><LanguageSelector /><ThemeToggle theme={theme} setTheme={changeTheme} /></div></header>
    <div className="login-wrap">
      <BorderGlow className={`login-glow ${shake ? "shake" : ""}`}>
        <section className="login-card">
          <span className="eyebrow">{t("WELCOME BACK")}</span>
          <h1>{t("Sign in to your workspace")}</h1>
          <p className="login-subtitle">{t("app.demoLogin")}</p>
          <form onSubmit={submit}>
            <fieldset className="role-picker"><legend>{t("Choose a role")}</legend>{roles.map((item) => <label key={item} className={role === item ? "role-option role-selected" : "role-option"}><input type="radio" name="role" value={item} checked={role === item} onChange={() => chooseRole(item)} /><span className="role-radio" /><span><b>{t(item)}</b><small>{t(item === "Admin" ? "Full workspace access" : item === "Manager" ? "Manage work and operations" : item === "Technician" ? "Assigned work and inspections" : "Assets and service requests")}</small></span></label>)}</fieldset>
            <label className="form-label" htmlFor="username">{t("auth.username")}</label>
            <input className="field login-field" id="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <label className="form-label" htmlFor="password">{t("auth.password")}</label>
            <div className="password-wrap"><input className="field login-field password-field" id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /><button className="password-toggle" type="button" aria-label={t(showPassword ? "Hide password" : "Show password")} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}</button></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <Button type="submit" className="login-submit" disabled={Date.now() < lockedUntil}>{t("auth.login")} <span aria-hidden="true">→</span></Button>
          </form>
          <div className="demo-account-note"><span className="demo-indicator" /> {t("Demo environment · Changes stay in this browser")}</div>
        </section>
      </BorderGlow>
      <Link className="back-home" href="/maintainxepert"><IconArrowLeft size={16} /> {t("Back to home")}</Link>
    </div>
  </main>;
}
