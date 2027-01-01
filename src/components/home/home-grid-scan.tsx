"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GridScan = dynamic(() => import("@/components/reactbits/GridScan/GridScan"), {
  ssr: false,
});

const TUNING = {
  COMMON: {
    cells: 8,
    depth: 1.9,
    scanDuration: 2.4,
    scanDelay: 0.6,
    clickEffect: "ping",
    lineThickness: 0.7,
    lineStyle: "dashed",
    depthFade: 0.15,
    scanWidth: 0.7,
    trail: 0.14,
    glow: 0.31,
    parallax: 0.3,
    autoScan: true,
    interactive: true,
    scanDirection: "forward",
    intro: true,
  },
  DARK: {
    linesColor: "#4d4757",
    scanColor: "#7dd3fc",
    lightMode: false,
    shading: 0.7,
    reflection: 0.35,
    points: true,
  },
  LIGHT: {
    lightMode: true,
    shading: 0.7,
    reflection: 0.35,
    points: true,
  },
  PHONES: {
    dpr: 1,
    cells: 6,
    glow: 0.2,
    reflection: 0.2,
    points: false,
    parallax: 0.2,
  },
  LOW_POWER: {
    points: false,
    reflection: 0,
    shading: 0.3,
    glow: 0,
    dpr: 1,
    intro: false,
  },
} as const;

type Theme = "light" | "dark";
type NavigatorCapabilities = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
};
type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function HomeGridScan({
  active = true,
  observeHero = true,
}: {
  active?: boolean;
  observeHero?: boolean;
}) {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [ready, setReady] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(false);
  const [environment, setEnvironment] = useState({
    phone: false,
    lowPower: false,
    reducedMotion: false,
  });

  useEffect(() => {
    const updateTheme = () => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gap-it-theme-change", updateTheme);
    window.addEventListener("storage", updateTheme);
    updateTheme();
    return () => {
      observer.disconnect();
      window.removeEventListener("gap-it-theme-change", updateTheme);
      window.removeEventListener("storage", updateTheme);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let frameId = 0;
    let timeoutId = 0;
    let idleId: number | undefined;
    const idleWindow = window as IdleWindow;

    const mountGrid = () => {
      if (cancelled) return;
      window.clearTimeout(timeoutId);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      setReady(true);
    };

    frameId = window.requestAnimationFrame(() => {
      timeoutId = window.setTimeout(mountGrid, 1200);
      idleId = idleWindow.requestIdleCallback?.(mountGrid, { timeout: 1200 });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
    };
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const capabilities = navigator as NavigatorCapabilities;
    const updateEnvironment = () => {
      const reducedMotion = reducedMotionQuery.matches;
      const lowPower =
        reducedMotion ||
        capabilities.connection?.saveData === true ||
        (typeof capabilities.deviceMemory === "number" && capabilities.deviceMemory <= 4) ||
        (typeof capabilities.hardwareConcurrency === "number" && capabilities.hardwareConcurrency <= 4);
      const next = {
        phone: window.innerWidth < 768,
        lowPower,
        reducedMotion,
      };
      setEnvironment((current) =>
        current.phone === next.phone &&
        current.lowPower === next.lowPower &&
        current.reducedMotion === next.reducedMotion
          ? current
          : next,
      );
    };

    updateEnvironment();
    reducedMotionQuery.addEventListener("change", updateEnvironment);
    capabilities.connection?.addEventListener("change", updateEnvironment);
    window.addEventListener("resize", updateEnvironment, { passive: true });
    return () => {
      reducedMotionQuery.removeEventListener("change", updateEnvironment);
      capabilities.connection?.removeEventListener("change", updateEnvironment);
      window.removeEventListener("resize", updateEnvironment);
    };
  }, []);

  useEffect(() => {
    if (!active) {
      setHeroVisible(false);
      return;
    }
    if (!observeHero || !("IntersectionObserver" in window)) {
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
  }, [active, observeHero]);

  const shouldMountGrid = active && ready && heroVisible && theme !== null;
  useEffect(() => {
    if (shouldMountGrid) setIntroPlayed(true);
  }, [shouldMountGrid]);

  const themeTuning = theme === "dark" ? TUNING.DARK : TUNING.LIGHT;
  const settings = {
    ...TUNING.COMMON,
    ...themeTuning,
    ...(environment.phone ? TUNING.PHONES : {}),
    ...(environment.lowPower ? TUNING.LOW_POWER : {}),
    ...(environment.reducedMotion
      ? { autoScan: false, interactive: false, parallax: 0 }
      : {}),
    intro: !environment.lowPower && !introPlayed,
  };

  return (
    <div aria-hidden="true" className="home-grid-scan">
      {shouldMountGrid && (
        <GridScan
          {...settings}
          className="home-grid-scan-canvas"
          enableGyro={false}
          enableWebcam={false}
          showPreview={false}
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}
