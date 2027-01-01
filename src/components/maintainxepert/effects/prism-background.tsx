"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ENABLE_PRISM } from "@/lib/maintainxepert/effects-config";
import { useLowPower } from "@/lib/maintainxepert/hooks";
import type { PrismProps } from "@/components/maintainxepert/reactbits/Prism/Prism";

const Prism = dynamic<PrismProps>(() => import("@/components/maintainxepert/reactbits/Prism/Prism"), { ssr: false });
const FALLBACK_COLORS = ["#00ABC2", "#4CA1A7", "#5B8DEF"];
const FALLBACK_ORANGE = "#F97316";

function preserveLightPaletteHue(color: string) {
  const match = color.trim().match(/^#([\da-f]{6})$/i);
  if (!match) return color;
  // Prism's light shader cubes the palette channels; invert that transform to retain the button's hue.
  const channels = [0, 2, 4].map((offset) => Number.parseInt(match[1].slice(offset, offset + 2), 16) / 255);
  return `#${channels.map((channel) => Math.round(Math.cbrt(channel) * 255).toString(16).padStart(2, "0")).join("")}`;
}

export function PrismBackground() {
  const lowPower = useLowPower();
  const [dark, setDark] = useState(false);
  const [palette, setPalette] = useState(FALLBACK_COLORS);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTheme = () => {
      const choice = root.dataset.themeChoice ?? "system";
      const isDark = choice === "dark" || (choice === "system" && prefersDark.matches);
      const resolvedTheme = isDark ? "dark" : "light";
      if (root.dataset.theme !== resolvedTheme) root.dataset.theme = resolvedTheme;

      const styles = getComputedStyle(root);
      setDark(isDark);
      setPalette([
        styles.getPropertyValue("--primary").trim() || (isDark ? FALLBACK_COLORS[0] : FALLBACK_ORANGE),
        styles.getPropertyValue("--primary-soft").trim() || FALLBACK_COLORS[1],
        styles.getPropertyValue("--secondary").trim() || FALLBACK_COLORS[2]
      ]);
    };
    const updateViewport = () => setViewportWidth(window.innerWidth);
    const observer = new MutationObserver(updateTheme);

    updateTheme();
    updateViewport();
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-theme-choice"] });
    prefersDark.addEventListener("change", updateTheme);
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => {
      observer.disconnect();
      prefersDark.removeEventListener("change", updateTheme);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    if (!ENABLE_PRISM) return;
    let cancelled = false;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    const showPrism = () => {
      if (!cancelled) setIdleReady(true);
    };
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(showPrism, { timeout: 1200 });
    } else {
      timeoutHandle = window.setTimeout(showPrism, 1200);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
    };
  }, []);

  const phone = viewportWidth > 0 && viewportWidth < 768;
  const tablet = viewportWidth >= 768 && viewportWidth < 1024;
  const colors = dark
    ? palette
    : [preserveLightPaletteHue(palette[0])];
  const prismProps: PrismProps = {
    animationType: lowPower ? "static" : "rotate",
    timeScale: 0.35,
    height: 3.5,
    baseWidth: 5.5,
    scale: phone ? 3 : 3.6,
    glow: dark ? (phone ? 0.8 : 1) : 2.2,
    saturation: dark ? 1.2 : 1,
    hueShift: 0,
    colorFrequency: 1,
    noise: 0,
    colors,
    interactive: !lowPower,
    hoverStrength: 1.5,
    inertia: 0.06,
    intro: !lowPower,
    resolution: lowPower ? 0.3 : phone ? 0.35 : 0.4,
    lightMode: !dark,
    dpr: phone ? 1 : undefined,
    offset: phone ? { x: 0, y: 140 } : tablet ? { x: 120, y: 60 } : { x: 280, y: 0 }
  };

  return (
    <div className="prism-background" aria-hidden="true">
      {ENABLE_PRISM && idleReady && <Prism {...prismProps} className="prism-background__canvas" aria-hidden="true" />}
    </div>
  );
}
