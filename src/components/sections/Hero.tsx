"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Wheel } from "@/components/visuals/Wheel";
import { Button } from "@/components/ui/Button";
import { RevealLines } from "@/components/ui/Reveal";
import { appointmentHref } from "@/content/site";
import { TOUCH_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

const EASE = [0.16, 1, 0.3, 1] as const;

const trust = ["Kwalitatieve autobanden", "Professionele wieluitlijning", "Persoonlijke service"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // On touch screens all hero motion stays off the main thread (see TOUCH_QUERY).
  const touch = useMediaQuery(TOUCH_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Pointer → light + tilt
  const px = useMotionValue(0.62);
  const py = useMotionValue(0.38);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const lightX = useTransform(sx, [0, 1], [8, 92]);
  const lightY = useTransform(sy, [0, 1], [8, 80]);
  const tiltY = useTransform(sx, [0, 1], [14, -14]);
  const tiltX = useTransform(sy, [0, 1], [-8, 8]);

  // Rotation = idle drift + scroll + pointer
  const drift = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!reduce && !touch) drift.set(drift.get() + delta * 0.006);
  });
  const scrollRot = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const pointerRot = useTransform(sx, [0, 1], [-25, 25]);
  const rotate = useTransform(() => drift.get() + scrollRot.get() + pointerRot.get());
  const readout = useTransform(rotate, (r) => `${(((r % 360) + 360) % 360).toFixed(1).padStart(5, "0")}°`);

  // Parallax on scroll
  const wheelY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    px.set(e.clientX / window.innerWidth);
    py.set(e.clientY / window.innerHeight);
  }

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-[var(--header-h)]"
    >
      {/* Studio lighting */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_74%_42%,rgb(255_255_255/0.10),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_76%_92%,rgb(255_31_46/0.28),transparent_70%)]" />
        <div className="tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_70%_45%,#000,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        {/* Floor horizon */}
        <div className="absolute inset-x-0 top-[78%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent max-md:hidden" />
      </div>

      {/* Wheel */}
      <motion.div
        aria-hidden="true"
        style={touch ? undefined : { y: wheelY }}
        className="pointer-events-none absolute -z-10 lg:[perspective:1600px]
          right-[-46vw] bottom-[-30vw] w-[118vw]
          sm:right-[-30vw] sm:bottom-[-26vw] sm:w-[92vw]
          lg:top-1/2 lg:right-[-13vw] lg:bottom-auto lg:w-[min(62vw,112vh)] lg:-translate-y-1/2
          xl:right-[-14vw] 2xl:right-[-10vw] 3xl:right-[-5vw]"
      >
        <motion.div
          initial={{ scale: 0.88, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 2, ease: EASE, delay: 0.1 }}
        >
          {touch ? (
            <Wheel autoSpin lightX={lightX} lightY={lightY} />
          ) : (
            <motion.div style={{ rotateY: tiltY, rotateX: tiltX }} className="[transform-style:preserve-3d]">
              <Wheel rotate={rotate} lightX={lightX} lightY={lightY} />
            </motion.div>
          )}
        </motion.div>

        {/* Alignment laser */}
        <div className="absolute inset-x-[-10%] top-1/2 h-px">
          <div className="h-px w-full animate-[laser-sweep_9s_var(--ease-in-out-quart)_infinite] bg-gradient-to-r from-transparent via-red to-transparent shadow-[0_0_18px_2px_rgb(255_31_46/0.65)]" />
        </div>

        {/* Readouts */}
        <motion.div
          className="absolute top-[18%] left-[-4%] hidden items-center gap-3 lg:flex"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: EASE }}
        >
          <span className="eyebrow text-mist">Rotatie</span>
          <motion.span className="font-mono text-sm tabular-nums text-white">{readout}</motion.span>
          <span className="h-px w-16 bg-white/30" />
        </motion.div>
        <motion.div
          className="absolute right-[18%] bottom-[6%] hidden items-center gap-3 lg:flex"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.6, ease: EASE }}
        >
          <span className="h-px w-16 bg-white/30" />
          <span className="eyebrow text-mist">Spoor</span>
          <span className="font-mono text-sm text-white">
            0°00′ <span className="text-red">●</span>
          </span>
        </motion.div>
      </motion.div>

      {/* Mobile readability scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/40 to-transparent lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/30 lg:to-transparent" />

      <motion.div style={touch ? undefined : { y: textY, opacity: fade }} className="container-wide relative flex flex-1 flex-col justify-center pt-10 pb-[52vw] sm:pb-14 lg:py-16">
        <div className="max-w-[min(100%,62rem)] 3xl:max-w-[80rem]">
          <h1 id="hero-title">
            <span className="eyebrow animate-rise mb-7 flex items-center gap-3 text-silver [animation-delay:0.15s]">
              <span className="h-px w-8 bg-red" aria-hidden="true" />
              <span className="max-sm:hidden">Precisie op de weg</span>
              <span className="text-red max-sm:hidden" aria-hidden="true">
                /
              </span>
              Autobanden &amp; wieluitlijning
            </span>
            <RevealLines
              as="span"
              immediate
              delay={0.25}
              className="block font-display text-hero"
              lines={[
                "Gebouwd voor",
                <>
                  de weg<span className="text-red">.</span>
                </>,
                <span key="b" className="text-red">Perfect</span>,
                <>
                  in balans<span className="text-red">.</span>
                </>,
              ]}
            />
          </h1>

          <p className="text-lead animate-rise mt-8 max-w-[34rem] text-silver [animation-delay:0.7s] md:mt-10">
            Van hoogwaardige autobanden tot nauwkeurige wieluitlijning. Alles voor optimale grip, controle en
            rijcomfort.
          </p>

          <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:0.85s] sm:flex-row sm:flex-wrap sm:gap-4">
            <Button href="#diensten">Ontdek onze diensten</Button>
            <Button href={appointmentHref} variant="ghost">
              Maak een afspraak
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Trust bar */}
      <motion.div
        className="relative border-t border-white/[0.08] bg-ink/40 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.3 }}
      >
        <div className="container-wide flex items-stretch">
          <ul className="flex flex-1 flex-wrap gap-x-5 gap-y-2 py-4 sm:grid sm:grid-cols-3 sm:gap-0 sm:py-0">
            {trust.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-2 border-white/[0.08] sm:gap-4 sm:py-6 sm:not-first:border-l sm:not-first:pl-6 lg:not-first:pl-10"
              >
                <span className="font-mono text-[0.62rem] text-red sm:text-[0.7rem]">0{i + 1}</span>
                <span className="font-mono text-[0.62rem] tracking-[0.14em] text-silver uppercase sm:text-[0.7rem] sm:tracking-[0.18em]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#statement"
            className="hidden items-center gap-4 border-l border-white/[0.08] pl-8 font-mono text-[0.7rem] tracking-[0.2em] text-mist uppercase transition-colors hover:text-white lg:flex"
          >
            Ontdek
            <span className="relative block h-8 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-0 animate-[scroll-cue_2.4s_var(--ease-in-out-quart)_infinite] bg-red" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
