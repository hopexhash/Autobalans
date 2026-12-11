"use client";

import { useId } from "react";
import { motion, type MotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/cn";

type WheelProps = {
  className?: string;
  /** Rotation in degrees. The caliper stays fixed, like on a real car. */
  rotate?: MotionValue<number>;
  /** Light position (0–100 %) for the specular highlight. */
  lightX?: MotionValue<number>;
  lightY?: MotionValue<number>;
  spokes?: 5 | 6;
  /** Show the red brake caliper */
  caliper?: boolean;
  /**
   * Spin with a compositor-only CSS animation instead of `rotate`.
   * Used on touch devices, where JS-driven rotation stutters while scrolling.
   */
  autoSpin?: boolean;
  /** Seconds per turn when `autoSpin` is on */
  spinSeconds?: number;
};

const R = 500;
const SIDEWALL_TEXT = "AUTOBALANS — AUTOBANDEN & WIELUITLIJNING — ";
const TREAD_GAP = (2 * Math.PI * (R - 9)) / 96 - 10;

function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [Math.round(r * Math.cos(a) * 100) / 100, Math.round(r * Math.sin(a) * 100) / 100] as const;
}

const DISC_LINES = Array.from({ length: 48 }, (_, i) => {
  const [x1, y1] = polar(150, i * 7.5 + (i % 2) * 2);
  const [x2, y2] = polar(288, i * 7.5 + (i % 2) * 2);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

function arcPath(r: number, start: number, end: number) {
  const [x1, y1] = polar(r, start);
  const [x2, y2] = polar(r, end);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

function caliperPath(rIn: number, rOut: number, start: number, end: number) {
  const [ox1, oy1] = polar(rOut, start);
  const [ox2, oy2] = polar(rOut, end);
  const [ix2, iy2] = polar(rIn, end);
  const [ix1, iy1] = polar(rIn, start);
  return `M ${ox1} ${oy1} A ${rOut} ${rOut} 0 0 1 ${ox2} ${oy2} Q ${polar(rOut - 6, end + 6).join(" ")} ${ix2} ${iy2} A ${rIn} ${rIn} 0 0 0 ${ix1} ${iy1} Q ${polar(rOut - 6, start - 6).join(" ")} ${ox1} ${oy1} Z`;
}

export function Wheel({ className, rotate, lightX, lightY, spokes = 5, caliper = true, autoSpin = false, spinSeconds = 60 }: WheelProps) {
  const uid = useId().replace(/[:«»]/g, "");
  const id = (name: string) => `${name}-${uid}`;

  const fallbackX = useTransform(() => 30);
  const fallbackY = useTransform(() => 22);
  const lx = lightX ?? fallbackX;
  const ly = lightY ?? fallbackY;
  const specular = useTransform(
    [lx, ly] as MotionValue<number>[],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgb(255 255 255 / 0.42), rgb(255 255 255 / 0.08) 28%, transparent 52%)`,
  );
  const rim = useTransform(
    [lx, ly] as MotionValue<number>[],
    ([x, y]: number[]) =>
      `conic-gradient(from ${Math.atan2(y - 50, x - 50) * (180 / Math.PI) + 90}deg at 50% 50%, rgb(255 255 255 / 0.5), transparent 18%, transparent 82%, rgb(255 255 255 / 0.5))`,
  );

  const pairs = spokes;
  const step = 360 / pairs;
  const spokeAngles = Array.from({ length: pairs }, (_, i) => [i * step - 7.5, i * step + 7.5]).flat();

  const lugs = Array.from({ length: 5 }, (_, i) => polar(66, i * 72));
  const circumference = 2 * Math.PI * 432;

  const spin = rotate && !autoSpin ? { rotate } : autoSpin ? { animationDuration: `${spinSeconds}s` } : undefined;
  const spinClass = cn(
    "absolute inset-0 will-change-transform",
    autoSpin && "animate-[spin_60s_linear_infinite] motion-reduce:animate-none",
  );

  return (
    <div className={cn("relative aspect-square select-none", className)} aria-hidden="true">
      {/* BACK: tyre, barrel and brake disc */}
      <motion.div className={spinClass} style={spin}>
        <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} className="h-full w-full">
          <defs>
            <radialGradient id={id("tyre")} r="0.5">
              <stop offset="0.72" stopColor="#030304" />
              <stop offset="0.78" stopColor="#18191d" />
              <stop offset="0.86" stopColor="#0f1013" />
              <stop offset="0.95" stopColor="#1d1e23" />
              <stop offset="1" stopColor="#060607" />
            </radialGradient>
            <radialGradient id={id("barrel")} r="0.5">
              <stop offset="0" stopColor="#1a1c20" />
              <stop offset="0.75" stopColor="#0b0c0e" />
              <stop offset="1" stopColor="#030304" />
            </radialGradient>
            <radialGradient id={id("disc")} r="0.5">
              <stop offset="0.4" stopColor="#2a2d33" />
              <stop offset="0.72" stopColor="#5b6068" />
              <stop offset="0.86" stopColor="#7a8089" />
              <stop offset="1" stopColor="#3b3f46" />
            </radialGradient>
            <path id={id("sidewall")} d={`M 0 -432 A 432 432 0 1 1 -0.01 -432`} />
          </defs>

          <circle r={R - 2} fill={`url(#${id("tyre")})`} />
          {/* tread blocks as one dashed ring (keeps the DOM small) */}
          <circle r={R - 9} fill="none" stroke="#000" strokeOpacity={0.65} strokeWidth={14} strokeDasharray={`10 ${TREAD_GAP}`} />
          <circle r={404} fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={2} />
          <circle r={462} fill="none" stroke="#fff" strokeOpacity={0.04} strokeWidth={2} />
          <text
            fill="#2c2f35"
            fontSize={25}
            fontWeight={800}
            letterSpacing={6}
            style={{ fontFamily: "var(--font-display)" }}
          >
            <textPath href={`#${id("sidewall")}`} textLength={circumference * 0.985} lengthAdjust="spacing">
              {SIDEWALL_TEXT.repeat(3)}
            </textPath>
          </text>

          <circle r={378} fill={`url(#${id("barrel")})`} />
          <circle r={292} fill={`url(#${id("disc")})`} />
          <path d={DISC_LINES} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
          {/* cross-drilled holes: round-capped zero-length dashes */}
          <circle r={196} fill="none" stroke="#0c0d10" strokeWidth={11} strokeLinecap="round" strokeDasharray={`0 ${(2 * Math.PI * 196) / 30}`} transform="rotate(6)" />
          <circle r={246} fill="none" stroke="#0c0d10" strokeWidth={11} strokeLinecap="round" strokeDasharray={`0 ${(2 * Math.PI * 246) / 30}`} />
          <circle r={150} fill="#202328" stroke="#0a0b0d" strokeWidth={6} />
        </svg>
      </motion.div>

      {/* STATIC: brake caliper */}
      {caliper && (
        <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id={id("caliper")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff4a55" />
              <stop offset="0.45" stopColor="#e5101e" />
              <stop offset="1" stopColor="#7a0710" />
            </linearGradient>
            <path id={id("caliperText")} d={arcPath(262, -150, -102)} />
          </defs>
          <path d={caliperPath(222, 312, -154, -98)} fill={`url(#${id("caliper")})`} />
          <path d={caliperPath(222, 312, -154, -98)} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
          <text fill="#fff" fontSize={19} fontWeight={800} letterSpacing={3} style={{ fontFamily: "var(--font-display)" }}>
            <textPath href={`#${id("caliperText")}`} startOffset="50%" textAnchor="middle">
              AUTOBALANS
            </textPath>
          </text>
        </svg>
      )}

      {/* FRONT: spokes, rim lip and hub */}
      <motion.div className={spinClass} style={spin}>
        <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} className="h-full w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]">
          <defs>
            <linearGradient id={id("spoke")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f4f6f8" />
              <stop offset="0.35" stopColor="#b9bec6" />
              <stop offset="0.7" stopColor="#6d737c" />
              <stop offset="1" stopColor="#2f3339" />
            </linearGradient>
            <linearGradient id={id("lip")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.3" stopColor="#9da3ab" />
              <stop offset="0.55" stopColor="#2e3238" />
              <stop offset="0.8" stopColor="#a8aeb6" />
              <stop offset="1" stopColor="#3d4148" />
            </linearGradient>
            <radialGradient id={id("hub")} r="0.5">
              <stop offset="0" stopColor="#d8dce1" />
              <stop offset="0.7" stopColor="#7d838c" />
              <stop offset="1" stopColor="#30343a" />
            </radialGradient>
          </defs>

          {spokeAngles.map((a, i) => (
            <g key={i} transform={`rotate(${a})`}>
              <path d="M -26 -96 Q -15 -230 -14 -366 L 14 -366 Q 15 -230 26 -96 Z" fill={`url(#${id("spoke")})`} />
              <path d="M -26 -96 Q -15 -230 -14 -366 L -8 -366 Q -10 -230 -15 -96 Z" fill="#fff" opacity={0.35} />
              <path d="M 26 -96 Q 15 -230 14 -366" fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={3} />
            </g>
          ))}

          <circle r={372} fill="none" stroke={`url(#${id("lip")})`} strokeWidth={20} />
          <circle r={360} fill="none" stroke="#000" strokeOpacity={0.6} strokeWidth={4} />
          <circle r={383} fill="none" stroke="#000" strokeOpacity={0.8} strokeWidth={3} />

          <circle r={104} fill={`url(#${id("hub")})`} />
          <circle r={104} fill="none" stroke="#1b1d21" strokeWidth={4} />
          {lugs.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" fill="#3a3e45" stroke="#14161a" strokeWidth={2} />
              <circle r={5} fill="#16181c" />
            </g>
          ))}
          <circle r={40} fill="#0b0c0e" stroke="#9ea4ac" strokeWidth={2.5} />
          <g transform="translate(-22 -22) scale(1.1)">
            <circle cx="20" cy="20" r="16.5" stroke="#e8eaed" strokeWidth="3" fill="none" />
            <path d="M5 20h30" stroke="#e8eaed" strokeWidth="3" />
            <circle cx="20" cy="20" r="3.2" fill="#e8eaed" />
            <path d="M17 0.5h6l-3 7z" fill="currentColor" />
          </g>
        </svg>
      </motion.div>

      {/* LIGHT: specular highlight that follows the light source */}
      <motion.div
        className="pointer-events-none absolute inset-[4%] rounded-full mix-blend-overlay"
        style={{ backgroundImage: specular }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full opacity-70 mix-blend-soft-light"
        style={{
          backgroundImage: rim,
          WebkitMaskImage: "radial-gradient(circle closest-side, transparent 71%, #000 72.5%, #000 76.5%, transparent 78%)",
          maskImage: "radial-gradient(circle closest-side, transparent 71%, #000 72.5%, #000 76.5%, transparent 78%)",
        }}
      />
    </div>
  );
}
