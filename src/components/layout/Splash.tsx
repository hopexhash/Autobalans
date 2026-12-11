"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LogoWordmark } from "./Logo";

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
          <span className="relative inline-flex pr-5 sm:pr-7">
            <LogoWordmark className="h-[26px] sm:h-[46px]" />
            <span className="absolute -top-2.5 right-0 font-sans text-[0.9rem] leading-none font-semibold sm:-top-3.5 sm:text-[1.3rem]">
              ©
            </span>
          </span>
        </div>
        <span className="splash-line mt-6 block h-[3px] w-full bg-red" />
      </div>
    </div>
  );
}
