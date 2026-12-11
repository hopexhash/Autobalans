"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { business, fullAddress } from "@/content/site";
import { getLenis } from "@/components/layout/SmoothScroll";
import { Button } from "./Button";
import { cn } from "@/lib/cn";

const destination = fullAddress ? `${business.name}, ${fullAddress}` : "";
const q = encodeURIComponent(destination);

const apps = [
  { name: "Google Maps", href: `https://www.google.com/maps/dir/?api=1&destination=${q}` },
  { name: "Apple Kaarten", href: `https://maps.apple.com/?daddr=${encodeURIComponent(fullAddress ?? "")}&q=${encodeURIComponent(business.name)}` },
  { name: "Waze", href: `https://waze.com/ul?q=${encodeURIComponent(fullAddress ?? "")}&navigate=yes` },
] as const;

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Opens a sheet that lets the visitor pick a navigation app for the
 * Autobalans address. `variant="address"` renders the address itself as the
 * trigger; `variant="button"` renders a ghost button.
 */
export function RouteChooser({
  variant = "address",
  className,
  children,
}: {
  variant?: "address" | "button" | "plain";
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const titleId = useId();

  if (!fullAddress) return null;

  function open() {
    setCopied(false);
    ref.current?.showModal();
    getLenis()?.stop();
  }
  function close() {
    ref.current?.close();
  }

  async function flitsmeister() {
    // Flitsmeister publishes no web link for navigating to an address, so the
    // address is copied for pasting. On Android the geo: link also opens the
    // system app picker, where Flitsmeister appears when it is installed.
    try {
      await navigator.clipboard.writeText(fullAddress!);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    if (/Android/i.test(navigator.userAgent)) {
      window.location.href = `geo:0,0?q=${q}`;
    }
  }

  return (
    <>
      {variant === "button" ? (
        <Button variant="ghost" onClick={open} className={className}>
          {children ?? "Plan uw route"}
        </Button>
      ) : variant === "plain" ? (
        <button type="button" onClick={open} aria-haspopup="dialog" className={className}>
          {children}
        </button>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className={cn(
            "group inline-flex items-start gap-2 text-left underline decoration-white/25 decoration-1 underline-offset-[5px] transition-colors hover:decoration-current",
            className,
          )}
        >
          <span>{children ?? fullAddress}</span>
          <span className="mt-[0.2em] shrink-0 opacity-60 transition-opacity group-hover:opacity-100">
            <PinIcon />
          </span>
          <span className="sr-only"> (route plannen)</span>
        </button>
      )}

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClose={() => getLenis()?.start()}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="route-sheet theme-dark m-0 mt-auto w-full max-w-none bg-transparent p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-md"
      >
        <div className="rounded-t-3xl bg-night px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] ring-1 ring-white/10 sm:rounded-3xl sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p id={titleId} className="eyebrow mb-2 text-silver">
                Route plannen
              </p>
              <p className="text-lg leading-snug">{fullAddress}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Sluiten"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-white/20 ring-inset transition-[box-shadow,transform] hover:ring-white/50 active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <p className="mb-3 text-sm text-mist">Openen met</p>
          <ul className="space-y-2">
            {apps.map((app) => (
              <li key={app.name}>
                <a
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="group flex items-center gap-4 rounded-2xl px-4 py-4 ring-1 ring-white/10 ring-inset transition-[background-color,box-shadow,transform] hover:bg-white/[0.04] hover:ring-white/30 active:scale-[0.98]"
                >
                  <PinIcon />
                  <span className="flex-1 font-medium">{app.name}</span>
                  <ArrowIcon />
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={flitsmeister}
                className="group flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left ring-1 ring-white/10 ring-inset transition-[background-color,box-shadow,transform] hover:bg-white/[0.04] hover:ring-white/30 active:scale-[0.98]"
              >
                <PinIcon />
                <span className="flex-1 font-medium">Flitsmeister</span>
                <ArrowIcon />
              </button>
              <p aria-live="polite" className="mt-2 min-h-[1.25rem] px-1 text-sm text-silver">
                {copied ? "Adres gekopieerd. Open Flitsmeister en plak het als bestemming." : ""}
              </p>
            </li>
          </ul>
        </div>
      </dialog>
    </>
  );
}
