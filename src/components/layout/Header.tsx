"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { appointmentHref, business, callHref, navigation } from "@/content/site";
import { cn } from "@/lib/cn";
import { getLenis } from "./SmoothScroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 420 && y > prev && !open);
  });

  // Close the menu when navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500",
          solid && !open
            ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="container-wide flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10">
            <Logo showTagline={false} />
          </Link>

          <nav aria-label="Hoofdnavigatie" className="hidden lg:block">
            <ul className="flex items-center xl:gap-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative block px-2.5 py-3 font-mono text-[0.72rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase text-silver xl:px-4 xl:tracking-[0.2em] transition-colors hover:text-white aria-[current=page]:text-white"
                  >
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
                      >
                        {item.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-red transition-opacity",
                        isActive(item.href) ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {callHref && (
              <a
                href={callHref}
                aria-label={`Bel Autobalans: ${business.phone}`}
                className="group relative z-10 flex h-12 items-center gap-3 px-3.5 font-mono text-[0.72rem] font-medium tracking-[0.18em] text-white uppercase ring-1 ring-white/20 ring-inset transition-colors hover:bg-white hover:text-ink sm:px-4"
              >
                <PhoneIcon className="h-[18px] w-[18px] text-red transition-colors group-hover:text-ink" />
                <span className="hidden whitespace-nowrap xl:inline">{business.phone}</span>
              </a>
            )}
            <div className="hidden sm:block">
              <Button href={appointmentHref}>Maak een afspraak</Button>
            </div>
            <button
              type="button"
              className="relative z-10 grid h-12 w-12 place-items-center ring-1 ring-white/20 ring-inset lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[2px] w-5 bg-white transition-transform duration-500 ease-out-expo",
                    open && "translate-y-[5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[2px] bg-white transition-all duration-500 ease-out-expo",
                    open ? "w-5 -translate-y-[5px] -rotate-45" : "w-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <nav aria-label="Mobiele navigatie" className="container-wide relative flex flex-1 flex-col justify-center pt-[var(--header-h)] pb-8">
              <ul className="space-y-1">
                {navigation.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-2 font-display text-[clamp(2.1rem,9.4vw,4.5rem)] leading-none text-white aria-[current=page]:text-red"
                      >
                        <span className="font-mono text-xs tracking-[0.2em] text-mist">0{i + 1}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
              >
                <Button href={appointmentHref} className="w-full sm:w-auto">
                  Maak een afspraak
                </Button>
                <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-[0.14em] text-silver uppercase">
                  {business.phoneE164 && <a href={`tel:${business.phoneE164}`}>{business.phone}</a>}
                  {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
                  <Link href="/contact">Contactgegevens</Link>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
        strokeLinecap="square"
      />
    </svg>
  );
}
