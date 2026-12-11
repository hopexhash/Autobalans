"use client";

import { useState } from "react";
import { fullAddress } from "@/content/site";
import { Placeholder } from "@/components/ui/Placeholder";

/**
 * Google Maps, loaded only after the visitor's click (privacy-friendly and
 * keeps third-party JavaScript off the initial page load).
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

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
      <circle cx="200" cy="130" r="40" fill="#ff1f2e" fillOpacity="0.12" />
      <path d="M200 106c-11 0-19 8-19 19 0 14 19 31 19 31s19-17 19-31c0-11-8-19-19-19Zm0 26a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" fill="#ff1f2e" />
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
    <div className="theme-dark relative aspect-[16/10] overflow-hidden ring-1 ring-white/10">
      {loaded ? (
        <iframe
          title={`Kaart: Autobalans, ${fullAddress}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="absolute inset-0 h-full w-full grayscale invert-[.92] hue-rotate-180"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          {backdrop}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-ink to-transparent p-5 sm:flex-row sm:items-end sm:justify-between">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="min-h-11 bg-white px-5 font-mono text-[0.7rem] tracking-[0.16em] text-ink uppercase transition-colors hover:bg-red hover:text-white"
            >
              Kaart laden
            </button>
            <p className="text-xs text-mist">Bij het laden deelt u gegevens met Google.</p>
          </div>
        </>
      )}
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-4 bg-ink/80 px-3 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-white uppercase backdrop-blur hover:bg-red"
      >
        Routebeschrijving ↗
      </a>
    </div>
  );
}
