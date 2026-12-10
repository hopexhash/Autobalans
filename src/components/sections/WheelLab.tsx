"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Wheel } from "@/components/visuals/Wheel";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";

/**
 * Interactive wheel: hover to steer the spin and the studio light, drag or
 * swipe to spin it with inertia. Pure SVG + transforms – no WebGL needed.
 */
export function WheelLab() {
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const angle = useMotionValue(0);
  const velocity = useRef(0); // deg / s
  const hoverTarget = useRef(18);
  const dragging = useRef<{ x: number; t: number } | null>(null);

  const lx = useMotionValue(50);
  const ly = useMotionValue(30);
  const lightX = useSpring(lx, { stiffness: 70, damping: 16 });
  const lightY = useSpring(ly, { stiffness: 70, damping: 16 });
  const tiltY = useTransform(lightX, [0, 100], [-10, 10]);
  const tiltX = useTransform(lightY, [0, 100], [8, -8]);
  const glowX = useTransform(lightX, (v) => `${v}%`);
  const glowY = useTransform(lightY, (v) => `${v}%`);
  const glow = useTransform(
    [glowX, glowY] as never,
    ([x, y]: string[]) => `radial-gradient(circle at ${x} ${y}, rgb(255 31 46 / 0.22), transparent 38%)`,
  );

  const speed = useMotionValue(0);
  const speedText = useTransform(speed, (v) => `${Math.round(Math.abs(v)).toString().padStart(3, "0")}°/s`);
  const angleText = useTransform(angle, (a) => `${(((a % 360) + 360) % 360).toFixed(1).padStart(5, "0")}°`);
  const meter = useTransform(speed, [0, 900], [0, 1], { clamp: true });
  const meterAbs = useTransform(meter, (v) => Math.abs(v));

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 64) / 1000;
    if (!dragging.current) {
      // ease toward the hover-driven target speed (inertia when released)
      const target = reduce ? 0 : hoverTarget.current;
      velocity.current += (target - velocity.current) * Math.min(1, dt * 1.6);
    }
    angle.set(angle.get() + velocity.current * dt);
    speed.set(velocity.current);
  });

  function onPointerMove(e: React.PointerEvent) {
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    lx.set(nx * 100);
    ly.set(ny * 100);

    if (dragging.current) {
      const now = performance.now();
      const dx = e.clientX - dragging.current.x;
      const dt = Math.max(1, now - dragging.current.t) / 1000;
      const deg = dx * 0.6;
      angle.set(angle.get() + deg);
      velocity.current = velocity.current * 0.6 + (deg / dt) * 0.4;
      dragging.current = { x: e.clientX, t: now };
    } else if (e.pointerType === "mouse") {
      hoverTarget.current = (nx - 0.5) * 520;
    }
  }

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = { x: e.clientX, t: performance.now() };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onPointerUp() {
    dragging.current = null;
    hoverTarget.current = 18;
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") velocity.current += 240;
    if (e.key === "ArrowLeft") velocity.current -= 240;
  }

  return (
    <section aria-labelledby="lab-title" className="grain relative isolate overflow-hidden bg-ink py-28 md:py-36">
      <div aria-hidden="true" className="tech-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />

      <div className="container-wide relative">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Eyebrow className="mb-8">
              Precision lab
            </Eyebrow>
            <RevealLines
              as="h2"
              id="lab-title"
              className="font-display text-h2"
              lines={[
                "Precision",
                <>
                  in motion<span className="text-red">.</span>
                </>,
              ]}
            />
          </div>
          <FadeIn className="max-w-md">
            <p className="text-lead text-silver">
              Een wiel draait duizenden keren per rit. Elke afwijking in balans of uitlijning voel je terug in het
              stuur, de banden en het rijcomfort.
            </p>
            <p className="eyebrow mt-6 text-mist">
              <span className="hidden md:inline">Beweeg de muis of sleep het wiel</span>
              <span className="md:hidden">Veeg over het wiel</span>
            </p>
          </FadeIn>
        </div>

        <div
          ref={stage}
          role="img"
          aria-label="Interactief lichtmetalen wiel. Gebruik de pijltjestoetsen om het wiel te laten draaien."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => {
            if (!dragging.current) hoverTarget.current = 18;
          }}
          className="relative mt-14 grid cursor-grab touch-pan-y place-items-center overflow-hidden py-10 select-none active:cursor-grabbing md:mt-20 md:py-16"
        >
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: glow }} />
          <span
            aria-hidden="true"
            className="font-display text-outline pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[19vw] leading-none whitespace-nowrap text-white/[0.06]"
          >
            Autobalans
          </span>

          <div className="relative w-[min(92vw,74vh,880px)] [perspective:1400px]">
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY }}>
              <Wheel rotate={angle} lightX={lightX} lightY={lightY} />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-x-[12%] -bottom-[6%] h-[10%] rounded-[50%] bg-black/80 blur-2xl"
            />
          </div>

          {/* HUD */}
          <dl className="pointer-events-none absolute inset-x-0 bottom-0 grid grid-cols-2 gap-4 font-mono text-xs md:inset-auto md:top-10 md:left-0 md:grid-cols-1 md:gap-6">
            <div>
              <dt className="eyebrow text-mist">Hoek</dt>
              <motion.dd className="mt-1 text-lg tabular-nums text-white">{angleText}</motion.dd>
            </div>
            <div className="text-right md:text-left">
              <dt className="eyebrow text-mist">Snelheid</dt>
              <dd className="mt-1 text-lg text-white">
                <motion.span className="tabular-nums">{speedText}</motion.span>
                <span className="mt-2 ml-auto block h-[3px] w-28 bg-white/10 md:ml-0" aria-hidden="true">
                  <motion.span className="block h-full origin-left bg-red" style={{ scaleX: meterAbs }} />
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
