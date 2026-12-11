"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { RevealLines } from "@/components/ui/Reveal";

/** Full-screen campaign moment: a night road rushing towards the viewer. */
export function BrandStatement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const horizon = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section
      ref={ref}
      aria-labelledby="brand-title"
      className="theme-dark grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-32"
    >
      {/* Sky + horizon glow */}
      <motion.div aria-hidden="true" style={{ scale: horizon }} className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#040506_0%,#0b0d12_45%,#14161a_58%,#060709_62%)]" />
        <div className="absolute inset-x-0 top-[57%] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent shadow-[0_0_40px_6px_rgb(255_255_255/0.12)]" />
        <div className="absolute left-1/2 top-[57%] h-[30vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-white/5 blur-3xl" />
      </motion.div>

      {/* Road plane */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[43%] [perspective:420px] [perspective-origin:50%_0%]">
        <div className="absolute bottom-0 left-1/2 h-[260%] w-[220vw] origin-bottom -translate-x-1/2 [transform:rotateX(76deg)]">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,#0d0e11_30%,#15171b_50%,#0d0e11_70%,transparent_100%)]" />
          {/* edge lines */}
          <div className="absolute inset-y-0 left-[33%] w-[6px] bg-white/30" />
          <div className="absolute inset-y-0 right-[33%] w-[6px] bg-white/30" />
          {/* centre dashes */}
          <div className="absolute inset-y-0 left-1/2 w-[8px] -translate-x-1/2 animate-[road-dash_0.55s_linear_infinite] bg-[repeating-linear-gradient(180deg,rgb(255_255_255/0.75)_0_120px,transparent_120px_240px)]" />
          {/* light trails */}
          <div className="absolute inset-y-0 left-[41%] w-[3px] animate-[road-dash_0.35s_linear_infinite] bg-[repeating-linear-gradient(180deg,rgb(255_255_255/0.7)_0_60px,transparent_60px_240px)] blur-[1px]" />
          <div className="absolute inset-y-0 left-[44%] w-[3px] animate-[road-dash_0.4s_linear_infinite] bg-[repeating-linear-gradient(180deg,rgb(255_255_255/0.5)_0_90px,transparent_90px_240px)] blur-[1px]" />
          <div className="absolute inset-y-0 right-[42%] w-[3px] animate-[road-dash_0.3s_linear_infinite] bg-[repeating-linear-gradient(180deg,rgb(255_255_255/0.6)_0_70px,transparent_70px_240px)] blur-[1px]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink/40" />
      </div>

      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(0_0_0/0.75))]" />

      <motion.div style={{ y: textY }} className="container-wide relative text-center">
        <RevealLines
          as="h2"
          id="brand-title"
          className="font-display text-mega mx-auto [text-shadow:0_10px_60px_rgb(0_0_0/0.6)]"
          lines={[
            "Vertrouwen",
            "begint waar",
            <span key="r">
              het <span className="text-red">rubber</span>
            </span>,
            "de weg raakt.",
          ]}
        />
        <p className="eyebrow mt-10 text-silver">Autobalans — Autobanden &amp; wieluitlijning</p>
      </motion.div>
    </section>
  );
}
