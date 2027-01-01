"use client";

import { useEffect, useMemo, useState } from "react";
import { IconBell, IconCalendarEvent, IconCircleCheck, IconClipboardCheck, IconGauge, IconPackage } from "@tabler/icons-react";
import MagicBento, { type MagicBentoItem } from "@/components/maintainxepert/reactbits/MagicBento";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";

export function FeatureCards() {
  const { t } = useLocale();
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [glowColor, setGlowColor] = useState("#f97316");
  const [disableAnimations, setDisableAnimations] = useState(false);

  const items = useMemo<MagicBentoItem[]>(() => [
    {
      id: "assets",
      icon: <IconGauge size={20} stroke={1.8} />,
      title: t("Assets"),
      description: t("Track equipment, condition, and service history across your plants."),
    },
    {
      id: "work-orders",
      icon: <IconClipboardCheck size={20} stroke={1.8} />,
      title: t("Work Orders"),
      description: t("Coordinate repairs, inspections, and planned work from one queue."),
    },
    {
      id: "preventive-maintenance",
      icon: <IconCalendarEvent size={20} stroke={1.8} />,
      title: t("Preventive Maintenance"),
      description: t("Keep recurring maintenance predictable and on schedule."),
    },
    {
      id: "inspections",
      icon: <IconCircleCheck size={20} stroke={1.8} />,
      title: t("Inspections"),
      description: t("Run equipment checklists and capture failed items for follow-up."),
    },
    {
      id: "spare-parts",
      icon: <IconPackage size={20} stroke={1.8} />,
      title: t("Spare Parts"),
      description: t("Monitor inventory levels and keep essential parts available."),
    },
    {
      id: "alerts",
      icon: <IconBell size={20} stroke={1.8} />,
      title: t("Alerts"),
      description: t("Review asset risks, overdue work, and inventory notifications."),
    },
  ], [t]);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateTheme = () => {
      setTheme(root.dataset.theme === "dark" ? "dark" : "light");
      setGlowColor(getComputedStyle(root).getPropertyValue("--primary").trim() || "#f97316");
    };
    updateTheme();
    const updateMotion = () => setDisableAnimations(reducedMotion.matches);
    updateMotion();
    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <section className="feature-bento" aria-label={t("Product features")}>
      <MagicBento
        items={items}
        columns={4}
        rowHeight={200}
        gap={12}
        radius={20}
        theme={theme}
        glowColor={glowColor}
        disableAnimations={disableAnimations}
        enableBorderGlow
        enableSpotlight
        spotlightRadius={300}
        clickEffect
      />
    </section>
  );
}
