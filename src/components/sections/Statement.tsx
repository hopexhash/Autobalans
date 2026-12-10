"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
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

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const words = ["Ieder", "detail", "telt."];
  const lineScale = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);

  return (
    <section
      id="statement"
      ref={ref}
      aria-labelledby="statement-title"
      className="grain relative overflow-hidden bg-ink py-28 md:py-40 3xl:py-52"
    >
      <div className="container-wide">
        <div className="relative z-10">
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

      </div>
    </section>
  );
}
