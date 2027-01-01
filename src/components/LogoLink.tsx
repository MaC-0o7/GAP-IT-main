"use client";

import Link, { type LinkProps } from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useLogoNavigation } from "@/hooks/use-logo-navigation";

type LogoLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick" | "onKeyDown"> & {
  href: LinkProps["href"];
  alternateHref: LinkProps["href"];
  onSingleClick?: () => void;
  children: ReactNode;
  style?: CSSProperties;
};

export function LogoLink({
  href,
  alternateHref,
  onSingleClick,
  children,
  style,
  ...linkProps
}: LogoLinkProps) {
  const { onClick, onKeyDown } = useLogoNavigation({
    singleClickHref: href.toString(),
    doubleClickHref: alternateHref.toString(),
    onSingleClick,
  });

  return (
    <Link
      {...linkProps}
      href={href}
      onClick={onClick}
      onKeyDown={onKeyDown}
      style={{
        ...style,
        userSelect: "none",
        WebkitUserSelect: "none",
        touchAction: "manipulation",
      }}
    >
      {children}
    </Link>
  );
}
