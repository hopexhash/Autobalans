"use client";

import { useEffect, useRef, useState } from "react";
import { fullAddress } from "@/content/site";
import { Placeholder } from "@/components/ui/Placeholder";
import { RouteChooser } from "@/components/ui/RouteChooser";

/**
 * Google Maps embed. The map brings around 1 MB of Google scripts that keep
 * the browser busy for a while, so it never loads during the page's own
 * start-up. It loads as soon as the visitor starts to scroll or tap
 * (normally seconds before they reach it), or straight away once the page
 * has loaded if the map is already on screen.
 */
export function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = () => setReady(true);
    const events = ["scroll", "pointerdown", "keydown", "touchstart", "wheel"] as const;
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));

    // Already (nearly) on screen: load right after the page itself.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (document.readyState === "complete") load();
        else window.addEventListener("load", load, { once: true });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("load", load);
      events.forEach((e) => window.removeEventListener(e, load));
    };
  }, []);

  const backdrop = (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="400" height="260" fill="#0f1013" />
      <g stroke="#23262c" strokeWidth="10" fill="none">
        <path d="M-10 70 C120 60 180 120 410 100" />
        <path d="M60 -10 L120 270" />
        <path d="M-10 200 C140 170 260 230 410 190" />
        <path d="M280 -10 C260 90 300 160 260 270" />
      </g>
      <g stroke="#1a1c21" strokeWidth="4" fill="none">
        <path d="M-10 140 H410 M200 -10 V270 M-10 30 L410 250" />
      </g>
      <circle cx="200" cy="130" r="40" fill="#0b0c0f" fillOpacity="0.08" />
      <path d="M200 106c-11 0-19 8-19 19 0 14 19 31 19 31s19-17 19-31c0-11-8-19-19-19Zm0 26a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" fill="#0b0c0f" />
    </svg>
  );

  if (!fullAddress) {
    return (
      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden ring-1 ring-white/10">
        {backdrop}
        <div className="relative bg-ink/80 px-5 py-4 text-center backdrop-blur">
          <Placeholder>Adres volgt – kaart verschijnt automatisch</Placeholder>
        </div>
      </div>
    );
  }

  const q = encodeURIComponent(fullAddress);
  return (
    <div ref={ref} className="relative aspect-[16/10] overflow-hidden bg-graphite ring-1 ring-white/10">
      {backdrop}
      {ready && (
        <iframe
          title={`Kaart: Autobalans, ${fullAddress}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="absolute inset-0 h-full w-full"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
      <RouteChooser
        variant="plain"
        className="absolute top-4 right-4 rounded-full bg-ink/80 px-4 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-white uppercase backdrop-blur transition-transform hover:bg-red active:scale-95"
      >
        Routebeschrijving ↗
      </RouteChooser>
    </div>
  );
}
