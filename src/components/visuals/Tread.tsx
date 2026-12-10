import { useId } from "react";
import { cn } from "@/lib/cn";

export type TreadKind = "summer" | "winter" | "allseason";

/**
 * Stylised but structurally faithful tread patterns:
 * - summer: stiff circumferential ribs, few sipes, wide water channels
 * - winter: dense zig-zag sipes (lamellen) in a directional V
 * - all-season: directional V blocks with moderate siping
 */
function Pattern({ kind }: { kind: TreadKind }) {
  const groove = "#040405";
  const edge = "#2b2e34";
  if (kind === "summer") {
    return (
      <>
        <rect width="400" height="80" fill="#141518" />
        {[96, 168, 232, 304].map((x) => (
          <rect key={x} x={x - 9} y="0" width="18" height="80" fill={groove} />
        ))}
        {[96, 168, 232, 304].map((x) => (
          <rect key={`e${x}`} x={x - 10} y="0" width="1.5" height="80" fill={edge} />
        ))}
        {/* shoulder blocks */}
        <path d="M0 20 L70 26 L70 32 L0 26Z M330 26 L400 20 L400 26 L330 32Z" fill={groove} />
        <path d="M0 60 L70 66 L70 70 L0 64Z M330 66 L400 60 L400 64 L330 70Z" fill={groove} />
        {/* rib notches */}
        <path d="M112 30 l20 6 M248 30 l20 6 M188 70 l20 6" stroke={groove} strokeWidth="4" />
      </>
    );
  }
  if (kind === "winter") {
    return (
      <>
        <rect width="400" height="80" fill="#151619" />
        <path d="M200 0 L200 80" stroke={groove} strokeWidth="6" />
        {[0, 40].map((y) => (
          <g key={y}>
            <path d={`M0 ${y + 10} L196 ${y + 40}`} stroke={groove} strokeWidth="9" />
            <path d={`M400 ${y + 10} L204 ${y + 40}`} stroke={groove} strokeWidth="9" />
            {[30, 70, 110, 150].map((x) => (
              <path
                key={x}
                d={`M${x} ${y + 15 + x * 0.15} l6 4 l6 -4 l6 4 l6 -4 l6 4`}
                stroke={groove}
                strokeWidth="2"
                fill="none"
                transform={`translate(0 ${12})`}
              />
            ))}
            {[230, 270, 310, 350].map((x) => (
              <path
                key={x}
                d={`M${x} ${y + 15 + (400 - x) * 0.15} l6 4 l6 -4 l6 4 l6 -4 l6 4`}
                stroke={groove}
                strokeWidth="2"
                fill="none"
                transform={`translate(-12 ${12})`}
              />
            ))}
          </g>
        ))}
        <path d="M120 0 L120 80 M280 0 L280 80" stroke={groove} strokeWidth="5" strokeDasharray="14 6" />
      </>
    );
  }
  return (
    <>
      <rect width="400" height="80" fill="#141518" />
      <path d="M200 0 L200 80" stroke={groove} strokeWidth="8" />
      {[0, 40].map((y) => (
        <g key={y}>
          <path d={`M10 ${y + 4} Q120 ${y + 16} 194 ${y + 40}`} stroke={groove} strokeWidth="11" fill="none" />
          <path d={`M390 ${y + 4} Q280 ${y + 16} 206 ${y + 40}`} stroke={groove} strokeWidth="11" fill="none" />
          <path d={`M60 ${y + 24} l40 8 M300 ${y + 32} l40 -8`} stroke={groove} strokeWidth="2.5" />
          <path d={`M130 ${y + 34} l28 6 M242 ${y + 40} l28 -6`} stroke={groove} strokeWidth="2.5" />
        </g>
      ))}
      <path d="M100 0 L100 80 M300 0 L300 80" stroke={groove} strokeWidth="10" />
    </>
  );
}

export function Tread({
  kind,
  className,
  height = 1200,
}: {
  kind: TreadKind;
  className?: string;
  /** viewBox height; increase for taller strips */
  height?: number;
}) {
  const uid = useId().replace(/[:«»]/g, "");
  return (
    <svg viewBox={`0 0 400 ${height}`} preserveAspectRatio="xMidYMid slice" className={cn("block", className)} aria-hidden="true">
      <defs>
        <pattern id={`tread-${uid}`} width="400" height="80" patternUnits="userSpaceOnUse">
          <Pattern kind={kind} />
        </pattern>
        <linearGradient id={`shade-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.85" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0.1" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="400" height={height} fill={`url(#tread-${uid})`} />
      <rect width="400" height={height} fill={`url(#shade-${uid})`} />
    </svg>
  );
}
