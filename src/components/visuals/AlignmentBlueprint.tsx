"use client";

import { motion, type MotionValue, useTransform } from "motion/react";

/**
 * Top-down engineering drawing of a car on an alignment rig.
 * `progress` (0 → 1) animates the front wheels from a visible toe
 * deviation to perfectly parallel, while the readouts count down to 0°00′.
 */
export function AlignmentBlueprint({ progress }: { progress: MotionValue<number> }) {
  const toe = useTransform(progress, [0, 1], [7, 0]);
  const toeRear = useTransform(progress, [0, 1], [-4, 0]);
  const negToe = useTransform(toe, (v) => -v);
  const negToeRear = useTransform(toeRear, (v) => -v);
  const fmt = (deg: number) => {
    const real = deg / 8; // drawing exaggerates angles ×8
    const d = Math.floor(Math.abs(real));
    const m = Math.round((Math.abs(real) - d) * 60);
    return `${real < -0.004 ? "−" : ""}${d}°${String(m).padStart(2, "0")}′`;
  };
  const front = useTransform(toe, fmt);
  const rear = useTransform(toeRear, fmt);
  const ok = useTransform(progress, [0.92, 1], [0, 1]);
  const beam = useTransform(progress, [0, 1], [0.35, 1]);

  const ink = "#0b0c0f";
  const line = "rgb(11 12 15 / 0.55)";

  return (
    <svg viewBox="0 0 640 900" className="h-full w-full" aria-hidden="true" fill="none">
      {/* Rig grid */}
      <g stroke="rgb(11 12 15 / 0.07)">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 40} 0V900`} />
        ))}
        {Array.from({ length: 23 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 40}H640`} />
        ))}
      </g>

      {/* Center line */}
      <path d="M320 30V870" stroke="#ff1f2e" strokeDasharray="10 8" strokeWidth="1.5" />

      {/* Car body (top view) */}
      <path
        d="M230 120 C230 70 270 52 320 52 C370 52 410 70 410 120 L420 330 C424 420 424 520 420 610 L412 770 C410 818 372 842 320 842 C268 842 230 818 228 770 L220 610 C216 520 216 420 220 330 Z"
        stroke={ink}
        strokeWidth="2.5"
        fill="rgb(255 255 255 / 0.55)"
      />
      <path d="M250 300 C270 280 370 280 390 300 L380 380 C350 372 290 372 260 380 Z" stroke={line} strokeWidth="1.5" />
      <path d="M262 600 C290 610 350 610 378 600 L386 690 C350 704 290 704 254 690 Z" stroke={line} strokeWidth="1.5" />
      <path d="M248 120 C270 100 370 100 392 120" stroke={line} strokeWidth="1.5" />

      {/* Axles */}
      <path d="M170 230H470 M170 690H470" stroke={line} strokeWidth="1.5" strokeDasharray="4 6" />

      {/* Laser beams between measuring heads */}
      <motion.g style={{ opacity: beam }} stroke="#ff1f2e" strokeWidth="1.5">
        <path d="M120 230 L120 690" />
        <path d="M520 230 L520 690" />
        <path d="M120 230 L520 230" strokeOpacity="0.5" />
        <path d="M120 690 L520 690" strokeOpacity="0.5" />
      </motion.g>

      {/* Wheels */}
      {[
        { x: 170, y: 230, r: toe },
        { x: 470, y: 230, r: negToe },
        { x: 170, y: 690, r: toeRear },
        { x: 470, y: 690, r: negToeRear },
      ].map((w, i) => (
        <motion.g key={i} style={{ rotate: w.r, x: w.x, y: w.y }}>
          <rect x="-24" y="-62" width="48" height="124" rx="10" fill={ink} />
          {Array.from({ length: 9 }, (_, j) => (
            <path key={j} d={`M-18 ${-50 + j * 12.5}h36`} stroke="#3a3e45" strokeWidth="3" />
          ))}
          <path d="M0 -80V80" stroke="#ff1f2e" strokeWidth="1" strokeDasharray="3 4" />
        </motion.g>
      ))}

      {/* Measuring heads */}
      {[
        [120, 230],
        [520, 230],
        [120, 690],
        [520, 690],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x - 12} y={y - 12} width="24" height="24" fill="#fff" stroke={ink} strokeWidth="2" />
          <circle cx={x} cy={y} r="4" fill="#ff1f2e" />
        </g>
      ))}

      {/* Readouts */}
      <g fontFamily="var(--font-jetbrains)" fontSize="15" fill={ink}>
        <text x="40" y="150" letterSpacing="2">VOOR · SPOOR</text>
        <motion.text x="40" y="176" fontSize="26" fontWeight="600">
          {front}
        </motion.text>
        <text x="40" y="790" letterSpacing="2">ACHTER · SPOOR</text>
        <motion.text x="40" y="816" fontSize="26" fontWeight="600">
          {rear}
        </motion.text>
        <motion.g style={{ opacity: ok }}>
          <rect x="452" y="788" width="150" height="36" fill="#ff1f2e" />
          <text x="527" y="812" textAnchor="middle" fill="#fff" fontSize="14" letterSpacing="2" fontWeight="600">
            UITGELIJND ✓
          </text>
        </motion.g>
      </g>
    </svg>
  );
}
