"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import ClickSpark, { type ClickSparkHandle, type ClickSparkShape } from "@/components/reactbits/ClickSpark/ClickSpark";

const PREFERENCE_KEY = "gap-it-click-effects";
type SavedPreference = "on" | "off" | null;

type ClickSparkContextValue = {
  effectsOn: boolean;
  preferenceReady: boolean;
  setEffectsOn: (enabled: boolean) => void;
  sparkAt: (clientX: number, clientY: number) => void;
  sparkFromElement: (element: HTMLElement | null) => void;
};

type NavigatorCapabilities = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
};

const ClickSparkContext = createContext<ClickSparkContextValue | null>(null);

function readThemeColors(): string[] {
  const isDark = document.documentElement.classList.contains("dark");
  const fallback = isDark ? ["#00ABC2", "#4CA1A7"] : ["#14B8A6", "#F97316"];
  const styles = getComputedStyle(document.documentElement);
  return [
    styles.getPropertyValue("--primary").trim() || fallback[0],
    styles.getPropertyValue("--secondary").trim() || fallback[1],
  ];
}

export function ClickSparkProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const clickSparkRef = useRef<ClickSparkHandle>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [preference, setPreference] = useState<SavedPreference>(null);
  const [preferenceReady, setPreferenceReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [narrowScreen, setNarrowScreen] = useState(false);
  const [sparkColor, setSparkColor] = useState(["#14B8A6", "#F97316"]);

  useEffect(() => {
    const readPreference = () => {
      try {
        const saved = window.localStorage.getItem(PREFERENCE_KEY);
        setPreference(saved === "on" || saved === "off" ? saved : null);
      } catch (error) {
        console.warn("Unable to read click effects preference from browser storage.", error);
        setPreference(null);
      }
    };

    const updateEnvironment = () => {
      const capabilities = navigator as NavigatorCapabilities;
      setReducedMotion(reducedMotionQuery.matches);
      setLowPower(
        capabilities.connection?.saveData === true ||
          (typeof capabilities.deviceMemory === "number" && capabilities.deviceMemory <= 4) ||
          (typeof capabilities.hardwareConcurrency === "number" && capabilities.hardwareConcurrency <= 4),
      );
      setNarrowScreen(window.innerWidth < 768);
    };

    const syncColors = () => setSparkColor(readThemeColors());
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const capabilities = navigator as NavigatorCapabilities;
    const observer = new MutationObserver(syncColors);

    readPreference();
    updateEnvironment();
    syncColors();
    setPreferenceReady(true);
    observer.observe(document.documentElement, { attributes: true });
    reducedMotionQuery.addEventListener("change", updateEnvironment);
    colorSchemeQuery.addEventListener("change", syncColors);
    capabilities.connection?.addEventListener("change", updateEnvironment);
    window.addEventListener("resize", updateEnvironment);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== PREFERENCE_KEY) return;
      setPreference(event.newValue === "on" || event.newValue === "off" ? event.newValue : null);
    };
    window.addEventListener("storage", onStorage);

    return () => {
      observer.disconnect();
      reducedMotionQuery.removeEventListener("change", updateEnvironment);
      colorSchemeQuery.removeEventListener("change", syncColors);
      capabilities.connection?.removeEventListener("change", updateEnvironment);
      window.removeEventListener("resize", updateEnvironment);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const explicitlyEnabled = preference === "on";
  const effectsOn =
    preferenceReady &&
    preference !== "off" &&
    (explicitlyEnabled || (!reducedMotion && !lowPower));

  const setEffectsOn = useCallback((enabled: boolean) => {
    const nextPreference: SavedPreference = enabled ? "on" : "off";
    setPreference(nextPreference);
    try {
      window.localStorage.setItem(PREFERENCE_KEY, nextPreference);
    } catch (error) {
      console.warn("Unable to save click effects preference to browser storage.", error);
    }
  }, []);

  const sparkAt = useCallback((clientX: number, clientY: number) => {
    if (!effectsOn) return;
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    clickSparkRef.current?.spark(clientX - rect.left, clientY - rect.top);
  }, [effectsOn]);

  const sparkFromElement = useCallback((element: HTMLElement | null) => {
    if (!effectsOn || !element) return;
    const rect = element.getBoundingClientRect();
    sparkAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }, [effectsOn, sparkAt]);

  const contextValue = useMemo(
    () => ({ effectsOn, preferenceReady, setEffectsOn, sparkAt, sparkFromElement }),
    [effectsOn, preferenceReady, setEffectsOn, sparkAt, sparkFromElement],
  );

  const isWorkspace = pathname === "/workspace" || pathname.startsWith("/workspace/");
  const shape: ClickSparkShape = isWorkspace ? "line" : "star";

  return (
    <ClickSparkContext.Provider value={contextValue}>
      <div className="w-full" ref={rootRef} style={{ minHeight: "100dvh" }}>
        <ClickSpark
          ref={clickSparkRef}
          disabled={!effectsOn}
          duration={isWorkspace ? 420 : 560}
          glow={isWorkspace ? 0 : 0.4}
          ring={!isWorkspace}
          shape={shape}
          sparkColor={sparkColor}
          sparkCount={narrowScreen ? 6 : isWorkspace ? 6 : 10}
          sparkRadius={narrowScreen ? 24 : isWorkspace ? 24 : 34}
          sparkSize={isWorkspace ? 11 : 14}
          style={{ width: "100%", height: "auto", minHeight: "100dvh" }}
        >
          {children}
        </ClickSpark>
      </div>
    </ClickSparkContext.Provider>
  );
}

export function useClickSpark(): ClickSparkContextValue {
  const context = useContext(ClickSparkContext);
  if (!context) throw new Error("useClickSpark must be used within ClickSparkProvider");
  return context;
}
