"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { MouseEventHandler, KeyboardEventHandler } from "react";

type LogoNavigationOptions = {
  singleClickHref: string;
  doubleClickHref: string;
  onSingleClick?: () => void;
};

export function useLogoNavigation({
  singleClickHref,
  doubleClickHref,
  onSingleClick,
}: LogoNavigationOptions): {
  onClick: MouseEventHandler<HTMLAnchorElement>;
  onKeyDown: KeyboardEventHandler<HTMLAnchorElement>;
} {
  const router = useRouter();
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const singleClickAction = useRef(onSingleClick);
  singleClickAction.current = onSingleClick;

  const clearPendingClick = useCallback(() => {
    if (clickTimer.current !== null) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
    clickCount.current = 0;
  }, []);

  const navigateSingle = useCallback(() => {
    singleClickAction.current?.();
    router.push(singleClickHref);
  }, [router, singleClickHref]);

  useEffect(() => clearPendingClick, [clearPendingClick]);

  const onClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    clickCount.current += 1;

    if (clickCount.current === 1) {
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        clickCount.current = 0;
        navigateSingle();
      }, 300);
      return;
    }

    clearPendingClick();
    router.push(doubleClickHref);
  };

  const onKeyDown: KeyboardEventHandler<HTMLAnchorElement> = (event) => {
    if (event.key !== "Enter" || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    event.preventDefault();
    clearPendingClick();

    if (event.shiftKey) {
      router.push(doubleClickHref);
      return;
    }

    navigateSingle();
  };

  return { onClick, onKeyDown };
}
