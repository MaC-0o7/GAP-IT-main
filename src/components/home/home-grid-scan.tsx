"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GridScan = dynamic(
  () => import("@/components/reactbits/GridScan/GridScan"),
  { ssr: false },
);

type ActiveTheme = "light" | "dark";

function getActiveTheme(): ActiveTheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function HomeGridScan({
  active = true,
  observeHero = true,
}: {
  active?: boolean;
  observeHero?: boolean;
}) {
  const [theme, setTheme] = useState<ActiveTheme | null>(null);
  const [dpr, setDpr] = useState<number | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const updateTheme = () => setTheme(getActiveTheme());
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gap-it-theme-change", updateTheme);
    updateTheme();
    return () => {
      observer.disconnect();
      window.removeEventListener("gap-it-theme-change", updateTheme);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const updateDpr = () => setDpr(media.matches ? 1 : undefined);
    updateDpr();
    media.addEventListener("change", updateDpr);
    window.addEventListener("resize", updateDpr, { passive: true });
    return () => {
      media.removeEventListener("change", updateDpr);
      window.removeEventListener("resize", updateDpr);
    };
  }, []);

  useEffect(() => {
    if (!observeHero) {
      setHeroVisible(true);
      return;
    }

    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [observeHero]);

  useEffect(() => {
    let timeout = 0;
    let idleId: number | undefined;
    const mount = () => {
      window.clearTimeout(timeout);
      setReady(true);
    };
    const idleWindow: {
      requestIdleCallback?: (callback: IdleRequestCallback) => number;
      cancelIdleCallback?: (handle: number) => void;
    } = window;
    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(mount);
      timeout = window.setTimeout(mount, 1200);
    } else {
      timeout = window.setTimeout(mount, 0);
    }
    return () => {
      window.clearTimeout(timeout);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
    };
  }, []);

  const dark = theme === "dark";
  const surface = dark
    ? "radial-gradient(ellipse at 50% 40%, #1C2541 0%, #0B132B 55%, #050A18 100%)"
    : "radial-gradient(ellipse at 50% 40%, #ECFEFF 0%, #FFFFFF 100%)";

  return (
    <div
      aria-hidden="true"
      className="home-grid-scan"
      style={theme ? { background: surface } : undefined}
    >
      {ready && (
        <GridScan
          autoScan
          cells={8}
          clickEffect="ping"
          depth={3}
          dpr={dpr}
          interactive
          lightMode={!dark}
          linesColor={dark ? "#7c3aed" : "#06B6D4"}
          paused={!active || !heroVisible}
          scanColor={dark ? "#ffffff" : "#DC2626"}
          scanDelay={1.6}
          scanDuration={2.4}
        />
      )}
    </div>
  );
}
