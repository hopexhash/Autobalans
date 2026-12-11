"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { TOUCH_QUERY } from "@/lib/useMediaQuery";

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

function headerOffset() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 80;
}

/**
 * Scroll to an in-page anchor such as "#contact", below the fixed header.
 * Works on every tap and leaves the URL unchanged.
 */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return false;
  if (lenis) {
    lenis.scrollTo(el, { offset: -headerOffset() });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
  // Keep the URL free of the hash: with "#contact" in it, a refresh would jump
  // back down to the contact section instead of staying where the visitor is.
  if (window.location.hash) {
    history.replaceState(history.state, "", window.location.pathname + window.location.search);
  }
  return true;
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
        anchors: { offset: -headerOffset() },
        smoothWheel: true,
      });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Start every newly navigated page at the top (or at its hash target). The
  // first page load is left to the browser, so a refresh keeps its position.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -headerOffset(), immediate: true });
        else el.scrollIntoView();
        return;
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
