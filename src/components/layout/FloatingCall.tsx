"use client";

import { useEffect, useState } from "react";
import { business, callHref } from "@/content/site";
import { cn } from "@/lib/cn";
import { PhoneIcon } from "./Header";

/**
 * Thumb-reachable call button on phones and tablets. Appears once the visitor
 * scrolls past the first screen, so it never covers the hero buttons.
 * Renders nothing until a verified phone number is set in `src/content/site.ts`.
 */
export function FloatingCall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!callHref) return;
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!callHref) return null;
  return (
    <>
      {/* Keeps the floating button from covering the end of the footer */}
      <div aria-hidden="true" className="theme-dark h-24 bg-night lg:hidden" />
      <a
        href={callHref}
        aria-label={`Bel Autobalans: ${business.phone}`}
        tabIndex={visible ? undefined : -1}
        className={cn(
          "fixed right-4 bottom-[max(0.5rem,calc(env(safe-area-inset-bottom)-0.75rem))] z-40 flex h-14 items-center gap-3 rounded-full bg-red pr-6 pl-5 font-mono text-[0.75rem] font-medium tracking-[0.18em] text-on-red uppercase shadow-[0_6px_16px_-4px_rgb(0_0_0/0.35)] transition-[opacity,transform] duration-500 ease-out-expo active:scale-95 lg:hidden",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <PhoneIcon className="h-5 w-5" />
        Bel direct
      </a>
    </>
  );
}
