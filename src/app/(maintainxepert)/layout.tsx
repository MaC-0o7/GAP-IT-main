import type { Metadata } from "next";
import { brand } from "@/lib/maintainxepert/brand";
import { LocaleProvider } from "@/lib/maintainxepert/i18n/locale";
import "./globals.css";

export const metadata: Metadata = {
  title: `${brand.name} | ${brand.tagline}`,
  description: "Equipment maintenance management for every team.",
  icons: { icon: "/maintainxpert-mx.png" },
};

const themeScript = `(()=>{try{const t=localStorage.getItem("equipexpert-theme")||"system";const d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";document.documentElement.dataset.themeChoice=t}catch{document.documentElement.dataset.theme="light"}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body><LocaleProvider>{children}</LocaleProvider></body>
    </html>
  );
}
