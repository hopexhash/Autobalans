import { ImageResponse } from "next/og";

export const alt = "Autobalans — Precisie in beweging. Autobanden & wieluitlijning.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 80% 40%, #2a0b10 0%, #060709 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="16.5" stroke="#fff" strokeWidth="3" />
            <path d="M5 20h30" stroke="#fff" strokeWidth="3" />
            <circle cx="20" cy="20" r="3.2" fill="#fff" />
            <path d="M17 .5h6l-3 7z" fill="#ff1f2e" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 900, letterSpacing: 2 }}>
            AUTO<span style={{ color: "#ff1f2e" }}>BALANS</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>GEBOUWD VOOR DE WEG.</span>
          <span style={{ color: "#ff1f2e" }}>PERFECT IN BALANS.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#c9cdd3", letterSpacing: 6 }}>
          AUTOBANDEN · WIELUITLIJNING · PRECISIE IN BEWEGING
        </div>
      </div>
    ),
    size,
  );
}
