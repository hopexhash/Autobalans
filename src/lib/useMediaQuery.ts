"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Matches a media query; false during server rendering. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Touch devices scroll on the compositor thread, so scroll-linked JS
 * transforms lag a frame behind and visibly jitter. Use this to fall back
 * to static layouts and CSS-only motion there.
 */
export const TOUCH_QUERY = "(hover: none), (pointer: coarse)";
