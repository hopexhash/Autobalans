"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { TOUCH_QUERY } from "@/lib/useMediaQuery";

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

/**
 * Inertia-based smooth scrolling for mouse and trackpad. Phones and tablets
 * keep their native scrolling and never download the library; it is also
 * skipped for reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia(`(prefers-reduced-motion: reduce), ${TOUCH_QUERY}`).matches) return;
    let cancelled = false;
    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({
        autoRaf: true,
        lerp: 0.11,
        anchors: { offset: -80 },
        smoothWheel: true,
      });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Start every new page at the top (or at its hash target).
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, immediate: true });
        else el.scrollIntoView();
        return;
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
