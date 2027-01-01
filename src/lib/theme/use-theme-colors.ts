"use client";

import { useEffect, useState } from "react";

type ThemeSnapshot = {
  isDark: boolean;
  primaryRgb: string;
  tokens: {
    background: string;
    surface: string;
    surface2: string;
    border: string;
    primary: string;
    text: string;
    muted: string;
  };
};

function normalizeColor(color: string, fallback: string): string {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return fallback;

  context.fillStyle = color || `rgb(${fallback})`;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return `${red}, ${green}, ${blue}`;
}

function readThemeSnapshot(): ThemeSnapshot {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const isDark = root.classList.contains("dark");
  const tokens = {
    background: styles.getPropertyValue("--bg").trim(),
    surface: styles.getPropertyValue("--surface").trim(),
    surface2: styles.getPropertyValue("--surface-secondary").trim(),
    border: styles.getPropertyValue("--border").trim(),
    primary: styles.getPropertyValue("--primary").trim(),
    text: styles.getPropertyValue("--text").trim(),
    muted: styles.getPropertyValue("--muted").trim(),
  };

  return {
    isDark,
    primaryRgb: normalizeColor(
      tokens.primary,
      isDark ? "0, 171, 194" : "20, 184, 166",
    ),
    tokens,
  };
}

export function useThemeColors() {
  const [snapshot, setSnapshot] = useState<ThemeSnapshot>(() =>
    typeof document === "undefined"
      ? {
          isDark: false,
          primaryRgb: "18, 59, 54",
          tokens: {
            background: "",
            surface: "",
            surface2: "",
            border: "",
            primary: "",
            text: "",
            muted: "",
          },
        }
      : readThemeSnapshot(),
  );

  useEffect(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSnapshot(readThemeSnapshot());
    const observer = new MutationObserver(update);

    observer.observe(root, { attributes: true });
    systemTheme.addEventListener("change", update);
    update();

    return () => {
      observer.disconnect();
      systemTheme.removeEventListener("change", update);
    };
  }, []);

  return { isDark: snapshot.isDark, primaryRgb: snapshot.primaryRgb };
}
