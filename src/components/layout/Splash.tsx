"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LogoMark } from "./Logo";

/**
 * Opening screen with the Autobalans name. Shown only when the homepage is
 * loaded or reloaded (not on other pages, and not when navigating back to the
 * homepage inside the site). The animation is pure CSS and is part of the
 * server HTML, so it plays immediately and never blocks the page.
 */
export function Splash() {
  const pathname = usePathname();
  // Decided once, on the first render: the layout stays mounted while
  // navigating, so the screen does not come back on later page changes.
  const [show] = useState(pathname === "/");
  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className="splash theme-dark fixed inset-0 z-[90] grid place-items-center bg-ink"
    >
      <div className="flex flex-col items-center">
        <div className="splash-logo flex items-center gap-4 text-white sm:gap-5">
          <LogoMark className="splash-mark h-12 w-12 sm:h-16 sm:w-16" />
          <span className="font-display text-[clamp(2.2rem,9vw,4.5rem)] leading-none tracking-[0.04em]">
            Auto<span className="text-red">balans</span>
          </span>
        </div>
        <span className="splash-line mt-6 block h-[3px] w-full bg-red" />
      </div>
    </div>
  );
}
