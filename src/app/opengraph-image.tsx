import { ImageResponse } from "next/og";

const MARK = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="#fff" color="#fff"><defs><mask id="t"><rect width="48" height="48" fill="#fff"/><path d="M24 0v48M0 24h48" stroke="#000" stroke-width="3.6"/></mask><mask id="m"><rect width="48" height="48" fill="#fff"/><circle cx="25.82" cy="21.49" r="0.85" fill="#000"/><circle cx="26.95" cy="24.96" r="0.85" fill="#000"/><circle cx="24.0" cy="27.1" r="0.85" fill="#000"/><circle cx="21.05" cy="24.96" r="0.85" fill="#000"/><circle cx="22.18" cy="21.49" r="0.85" fill="#000"/><circle cx="24" cy="24" r="1.3" fill="#000"/></mask></defs><g><path d="M23.8 19.4L22.5 19.65L22.17 11.74L23.72 11.6ZM24.2 19.4L25.5 19.65L25.83 11.74L24.28 11.6ZM28.31 22.39L27.67 21.23L35.1 18.47L35.7 19.9ZM28.43 22.77L28.6 24.08L36.23 21.95L35.88 20.44ZM26.86 27.6L27.77 26.64L32.69 32.84L31.51 33.86ZM26.54 27.84L25.34 28.4L29.73 35.0L31.06 34.19ZM21.46 27.84L22.66 28.4L18.27 35.0L16.94 34.19ZM21.14 27.6L20.23 26.64L15.31 32.84L16.49 33.86ZM19.57 22.77L19.4 24.08L11.77 21.95L12.12 20.44ZM19.69 22.39L20.33 21.23L12.9 18.47L12.3 19.9Z"/><circle cx="24" cy="24" r="16.2" fill="none" stroke="#fff" stroke-width="4.4" mask="url(#t)"/><circle cx="24" cy="24" r="12.7" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="24" cy="24" r="5.4" mask="url(#m)"/><path d="M24 1v9.6M24 37.4v9.6M1 24h9.6M37.4 24h9.6" stroke="#fff" stroke-width="2"/></g></svg>`)}`;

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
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
