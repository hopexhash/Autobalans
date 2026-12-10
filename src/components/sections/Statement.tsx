"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Tread } from "@/components/visuals/Tread";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn } from "@/components/ui/Reveal";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, ["blur(6px)", "blur(0px)"]);
  return (
    <motion.span style={{ opacity, filter: blur }} className="block">
      {children}
    </motion.span>
  );
}

const callouts = [
  { label: "Schouder", note: "Stabiliteit in bochten" },
  { label: "Groeven", note: "Waterafvoer" },
  { label: "Profiel", note: "Grip & remweg" },
];

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const words = ["Every", "detail", "matters."];
  const treadY = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const lineScale = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);

  return (
    <section
      id="statement"
      ref={ref}
      aria-labelledby="statement-title"
      className="grain relative overflow-hidden bg-ink py-28 md:py-40 3xl:py-52"
    >
      <div className="container-wide grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 lg:col-span-7">
          <Eyebrow className="mb-10">
            De Autobalans-filosofie
          </Eyebrow>
          <h2 id="statement-title" className="font-display text-giga">
            {words.map((w, i) => (
              <Word key={w} progress={scrollYProgress} range={[0.12 + i * 0.09, 0.3 + i * 0.09]}>
                {w}
              </Word>
            ))}
          </h2>
          <motion.div style={{ scaleX: lineScale }} className="mt-12 h-px w-full max-w-xl origin-left bg-gradient-to-r from-red to-transparent" />
          <FadeIn className="mt-10 max-w-xl">
            <p className="text-lead text-silver">
              Goede banden en een nauwkeurige wieluitlijning maken het verschil. Bij Autobalans draait alles om
              kwaliteit, precisie en vertrouwen op de weg.
            </p>
          </FadeIn>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[70vh] max-h-[860px] min-h-[420px] w-full max-w-[520px] [perspective:1200px]">
            <div className="absolute inset-0 overflow-hidden rounded-[2px] [transform:rotateY(-18deg)_rotateX(6deg)] shadow-[0_60px_120px_-30px_rgb(0_0_0/0.9)]">
              <motion.div style={{ y: treadY }} className="absolute inset-x-0 -top-[10%] h-[150%]">
                <Tread kind="summer" className="h-full w-full" height={1800} />
              </motion.div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_30%_25%,rgb(255_255_255/0.26),transparent_60%)] mix-blend-screen" />
              <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-red/25 to-transparent mix-blend-screen" />
              <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
            </div>
            <ul className="absolute inset-y-0 right-0 flex flex-col justify-around py-[12%] max-sm:pr-2 lg:-right-10 xl:-right-24">
              {callouts.map((c, i) => (
                <FadeIn as="li" key={c.label} delay={0.2 + i * 0.12} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-red shadow-[0_0_12px_rgb(255_31_46)]" aria-hidden="true" />
                  <span className="h-px w-8 bg-white/40 md:w-14" aria-hidden="true" />
                  <span className="bg-ink/70 px-2 py-1 backdrop-blur">
                    <span className="eyebrow block text-white">{c.label}</span>
                    <span className="block text-xs text-mist">{c.note}</span>
                  </span>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
