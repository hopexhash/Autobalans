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
          "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center gap-3 rounded-full bg-red pr-6 pl-5 font-mono text-[0.75rem] font-medium tracking-[0.18em] text-snow uppercase shadow-[0_12px_32px_-8px_rgb(255_31_46/0.7)] transition-[opacity,transform] duration-500 ease-out-expo active:scale-95 lg:hidden",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <span className="relative grid h-5 w-5 place-items-center">
          <span className="absolute inset-[-6px] animate-ping rounded-full bg-snow/25 [animation-duration:2.4s]" />
          <PhoneIcon className="relative h-5 w-5" />
        </span>
        Bel direct
      </a>
    </>
  );
}
