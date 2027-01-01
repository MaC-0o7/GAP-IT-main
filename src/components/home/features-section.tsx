"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  IconActivity,
  IconAlertTriangle,
  IconChartBar,
  IconCpu,
  IconDatabase,
  IconUsers,
} from "@tabler/icons-react";
import type {
  MagicBentoItem,
  MagicBentoProps,
} from "@/components/reactbits/MagicBento/MagicBento";
import "@/components/reactbits/MagicBento/MagicBento.css";
import { FeatureArt, type FeatureArtKind } from "@/components/home/feature-art";
import { HomeSection } from "@/components/home/home-sections";
import { HomeText } from "@/components/home/home-text";
import { readDemoSession } from "@/lib/auth/session";
import {
  roleCan,
  WORKSPACE_SECTION_PERMISSIONS,
  type WorkspaceSectionId,
} from "@/lib/auth/permissions";
import { useT } from "@/lib/i18n/provider";
import { useThemeColors } from "@/lib/theme/use-theme-colors";

function MagicBentoSkeleton() {
  return (
    <div aria-hidden="true" className="features-bento-skeleton">
      {Array.from({ length: 6 }, (_, index) => (
        <div
          className={`features-skeleton-card${index === 0 ? " features-skeleton-card--live" : ""}${index === 5 ? " features-skeleton-card--roles" : ""}`}
          key={index}
        >
          <div className="features-skeleton-mark" />
          <div className="features-skeleton-art" />
        </div>
      ))}
    </div>
  );
}

const MagicBento = dynamic<MagicBentoProps>(
  () => import("@/components/reactbits/MagicBento/MagicBento"),
  { ssr: false, loading: MagicBentoSkeleton },
);

const featureDestinations: Record<string, WorkspaceSectionId | null> = {
  liveMeasurements: "live-measurements",
  spcAnalysis: "spc-analytics",
  traceability: "traceability",
  instruments: "instrument-management",
  qualityEvents: "alerts-quality-events",
  rolesAccess: null,
};

const themeStyle = {
  "--mb-surface": "var(--surface)",
  "--mb-edge": "color-mix(in srgb, var(--text) 10%, transparent)",
  "--mb-highlight": "transparent",
  "--mb-shadow":
    "0 10px 30px -18px color-mix(in srgb, var(--text) 25%, transparent)",
  "--mb-tile": "var(--surface-secondary)",
  "--mb-tile-edge": "color-mix(in srgb, var(--text) 8%, transparent)",
  "--mb-tile-highlight": "transparent",
  "--mb-tile-shadow": "none",
  "--mb-well": "color-mix(in srgb, var(--text) 4%, transparent)",
  "--mb-well-edge": "color-mix(in srgb, var(--text) 8%, transparent)",
  "--mb-ink": "var(--text)",
  "--mb-muted": "var(--muted)",
  "--mb-faint": "color-mix(in srgb, var(--muted) 60%, transparent)",
  "--mb-line": "color-mix(in srgb, var(--text) 12%, transparent)",
  "--mb-focus": "var(--primary)",
} as CSSProperties;

export function FeaturesSection() {
  const { t, language } = useT();
  const { isDark, primaryRgb } = useThemeColors();
  const router = useRouter();
  const [lowPower, setLowPower] = useState(true);
  const rowHeight = language === "en" ? 210 : 250;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const browser = navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
      deviceMemory?: number;
    };
    const connection = browser.connection;
    const update = () => {
      setLowPower(
        reducedMotion.matches ||
          connection?.saveData === true ||
          (typeof browser.deviceMemory === "number" && browser.deviceMemory <= 4) ||
          browser.hardwareConcurrency <= 4,
      );
    };

    reducedMotion.addEventListener("change", update);
    connection?.addEventListener("change", update);
    update();
    return () => {
      reducedMotion.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
    };
  }, []);

  const onItemClick: NonNullable<MagicBentoProps["onItemClick"]> = (item) => {
    const sectionId = featureDestinations[String(item.id)];
    const session = readDemoSession();

    if (!session) {
      const returnTo = sectionId
        ? `/workspace?section=${encodeURIComponent(sectionId)}`
        : "/workspace";
      router.push(`/login?returnTo=${encodeURIComponent(returnTo)}`);
      return;
    }

    if (
      sectionId &&
      roleCan(
        session.role,
        WORKSPACE_SECTION_PERMISSIONS[sectionId],
        "view",
      )
    ) {
      router.push(`/workspace?section=${encodeURIComponent(sectionId)}`);
      return;
    }

    router.push("/workspace");
  };

  const feature = (
    id: string,
    kind: FeatureArtKind,
    label: string,
    title: string,
    description: string,
    ariaLabel: string,
    icon: ReactNode,
    colSpan = 1,
    rowSpan = 1,
  ): MagicBentoItem => ({
    id,
    label,
    title,
    description,
    ariaLabel,
    icon,
    visual: <FeatureArt kind={kind} />,
    colSpan,
    rowSpan,
  });

  const items: MagicBentoItem[] = [
    feature(
      "liveMeasurements",
      "measurements",
      t("home.bentoLiveLabel"),
      t("home.bentoLiveTitle"),
      t("home.bentoLiveDescription"),
      t("home.bentoLiveAriaLabel"),
      <IconActivity aria-hidden="true" size={16} stroke={1.8} />,
      2,
      2,
    ),
    feature(
      "spcAnalysis",
      "spc",
      t("home.bentoSpcLabel"),
      t("home.bentoSpcTitle"),
      t("home.bentoSpcDescription"),
      t("home.bentoSpcAriaLabel"),
      <IconChartBar aria-hidden="true" size={16} stroke={1.8} />,
    ),
    feature(
      "traceability",
      "traceability",
      t("home.bentoTraceabilityLabel"),
      t("home.bentoTraceabilityTitle"),
      t("home.bentoTraceabilityDescription"),
      t("home.bentoTraceabilityAriaLabel"),
      <IconDatabase aria-hidden="true" size={16} stroke={1.8} />,
    ),
    feature(
      "instruments",
      "instruments",
      t("home.bentoInstrumentsLabel"),
      t("home.bentoInstrumentsTitle"),
      t("home.bentoInstrumentsDescription"),
      t("home.bentoInstrumentsAriaLabel"),
      <IconCpu aria-hidden="true" size={16} stroke={1.8} />,
    ),
    feature(
      "qualityEvents",
      "events",
      t("home.bentoEventsLabel"),
      t("home.bentoEventsTitle"),
      t("home.bentoEventsDescription"),
      t("home.bentoEventsAriaLabel"),
      <IconAlertTriangle aria-hidden="true" size={16} stroke={1.8} />,
    ),
    feature(
      "rolesAccess",
      "roles",
      t("home.bentoRolesLabel"),
      t("home.bentoRolesTitle"),
      t("home.bentoRolesDescription"),
      t("home.bentoRolesAriaLabel"),
      <IconUsers aria-hidden="true" size={16} stroke={1.8} />,
      4,
    ),
  ];

  return (
    <HomeSection
      className="home-transparent-section scroll-mt-20"
      id="features"
      labelledBy="home-bento-title"
    >
      <header className="home-section-heading">
        <p className="home-section-eyebrow">
          <HomeText as="span">{t("home.bentoFeaturesEyebrow")}</HomeText>
        </p>
        <HomeText
          as="h2"
          className="home-section-title"
          id="home-bento-title"
        >
          {t("home.bentoFeaturesTitle")}
        </HomeText>
        <HomeText as="p" className="home-section-copy mt-4 max-w-3xl" hover={false}>
          {t("home.bentoFeaturesSubtitle")}
        </HomeText>
      </header>
      <div
        className="features-bento-frame"
        style={{ "--features-row-height": `${rowHeight}px` } as CSSProperties}
      >
        <MagicBento
          className="features-magic-bento"
          clickEffect={!lowPower}
          columns={4}
          disableAnimations={lowPower}
          enableBorderGlow={!lowPower}
          enableMagnetism={false}
          enableSpotlight={!lowPower}
          enableStars={false}
          enableTilt={false}
          gap={12}
          glowColor={primaryRgb}
          intro={!lowPower}
          items={items}
          onItemClick={onItemClick}
          radius={20}
          rowHeight={rowHeight}
          spotlightRadius={300}
          style={themeStyle}
          textAutoHide={language === "en"}
          theme={isDark ? "dark" : "light"}
        />
      </div>
    </HomeSection>
  );
}
