import { ImageResponse } from "next/og";

const MARK = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="#fff"><defs><mask id="t"><rect width="48" height="48" fill="#fff"/><path d="M24 0v48M0 24h48" stroke="#000" stroke-width="1.9"/></mask><mask id="m"><rect width="48" height="48" fill="#fff"/><circle cx="24.00" cy="19.40" r="0.68" fill="#000"/><circle cx="28.37" cy="22.58" r="0.68" fill="#000"/><circle cx="26.70" cy="27.72" r="0.68" fill="#000"/><circle cx="21.30" cy="27.72" r="0.68" fill="#000"/><circle cx="19.63" cy="22.58" r="0.68" fill="#000"/><circle cx="24" cy="24" r="1.9" fill="#000"/><path d="M24.00 16.80L24.00 11.40M30.85 21.78L35.98 20.11M28.23 29.82L31.41 34.19M19.77 29.82L16.59 34.19M17.15 21.78L12.02 20.11" stroke="#000" stroke-width="0.5"/></mask></defs><circle cx="24" cy="24" r="17.05" fill="none" stroke="#fff" stroke-width="5.3" mask="url(#t)"/><circle cx="24" cy="24" r="13.05" fill="none" stroke="#fff" stroke-width="1.15"/><g mask="url(#m)"><path d="M22.65 11.50L25.35 11.50L28.11 18.34L35.47 18.85L36.31 21.42L30.66 26.16L32.44 33.32L30.26 34.91L24.00 31.00L17.74 34.91L15.56 33.32L17.34 26.16L11.69 21.42L12.53 18.85L19.89 18.34Z"/><circle cx="24" cy="24" r="6.4"/></g><path d="M24 .2v9.6M24 38.2v9.6M.2 24h9.6M38.2 24h9.6" stroke="#fff" stroke-width="0.96"/></svg>`)}`;

export const alt = "Autobalans — Perfect in balans. Autobanden & wieluitlijning.";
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
          <img src={MARK} width={72} height={72} alt="" />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 900, letterSpacing: 2 }}>
            AUTOBALANS
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2 }}>
          <span style={{ color: "#ff1f2e" }}>PERFECT IN BALANS.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#c9cdd3", letterSpacing: 6 }}>
          AUTOBANDEN · WIELUITLIJNING · AMSTERDAM
        </div>
      </div>
    ),
    size,
  );
}
