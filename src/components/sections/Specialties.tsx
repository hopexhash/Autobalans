"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Wheel } from "@/components/visuals/Wheel";
import { AlignmentBlueprint } from "@/components/visuals/AlignmentBlueprint";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, MaskReveal, RevealLines } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { TOUCH_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

function TyresExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-6%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const touch = useMediaQuery(TOUCH_QUERY);

  return (
    <div ref={ref} className="grain relative isolate overflow-hidden bg-graphite">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_85%_50%,rgb(255_31_46/0.16),transparent_65%)]" />

      {/* Oversized tyre, cropped by the viewport */}
      <motion.div
        aria-hidden="true"
        style={touch ? undefined : { x }}
        className="pointer-events-none absolute -z-10 top-1/2 right-[-60vw] w-[130vw] -translate-y-1/2 opacity-60
          sm:right-[-50vw] sm:w-[110vw] lg:right-[-34vw] lg:w-[78vw] lg:opacity-100 3xl:right-[-26vw] 3xl:w-[70vw]"
      >
        <Wheel rotate={rotate} autoSpin={touch} spokes={6} caliper={false} />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite via-graphite/85 to-transparent lg:via-graphite/60" />

      <div className="container-wide relative grid min-h-[100svh] items-center py-28 md:py-36 lg:grid-cols-12">
        <motion.span
          aria-hidden="true"
          style={touch ? undefined : { y: numberY }}
          className="font-display text-outline pointer-events-none absolute top-[6%] left-[calc(var(--gutter)-0.06em)] text-[clamp(8rem,26vw,30rem)] leading-none text-white/[0.06]"
        >
          01
        </motion.span>
        <div className="relative lg:col-span-9 3xl:col-span-8">
          <Eyebrow index="01" className="mb-10">
            Autobanden
          </Eyebrow>
          <RevealLines
            as="h2"
            className="font-display text-mega"
            lines={[
              "De juiste grip",
              <>
                verandert <span className="text-red">alles.</span>
              </>,
            ]}
          />
          <FadeIn className="mt-10 max-w-xl" delay={0.15}>
            <p className="text-lead text-silver">
              Ontdek de juiste autobanden voor jouw auto. Van zomerbanden tot winterbanden en all-seasonbanden.
            </p>
          </FadeIn>
          <FadeIn className="mt-10" delay={0.25}>
            <Button href="/autobanden">Ontdek autobanden</Button>
          </FadeIn>
        </div>
      </div>

      <div className="relative border-y border-white/[0.07] bg-ink/60 py-6 backdrop-blur-sm">
        <Marquee items={["Zomerbanden", "Winterbanden", "All-seasonbanden", "Persoonlijk bandenadvies"]} />
      </div>
    </div>
  );
}

function AlignmentExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.55"] });
  const progress = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 80, damping: 24 });

  return (
    <div ref={ref} className="relative overflow-hidden bg-paper text-ink">
      <div className="container-wide grid items-center gap-16 py-28 md:py-36 lg:grid-cols-12 lg:gap-8 3xl:py-44">
        <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5">
          <MaskReveal className="relative mx-auto aspect-[640/900] w-full max-w-[560px] bg-white shadow-[0_40px_100px_-40px_rgb(0_0_0/0.35)] 3xl:max-w-[640px]">
            <AlignmentBlueprint progress={progress} />
            <span className="eyebrow absolute top-4 right-4 text-ink/50">Fig. 02 — Wieluitlijning</span>
            <span className="absolute bottom-4 left-4 font-mono text-[0.62rem] tracking-wider text-ink/40">
              Hoeken overdreven weergegeven
            </span>
          </MaskReveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-8 xl:col-span-6 xl:col-start-7">
          <Eyebrow index="02" className="mb-10" tone="dark">
            Wieluitlijning
          </Eyebrow>
          <RevealLines
            as="h2"
            className="font-display text-h2"
            lines={[
              "Perfect",
              "uitgelijnd.",
              <span key="c" className="text-red">
                Meer controle.
              </span>,
            ]}
          />
          <FadeIn className="mt-10 max-w-xl" delay={0.15}>
            <p className="text-lead text-ink/70">
              Een nauwkeurige wieluitlijning draagt bij aan een stabiele wegligging, optimaal rijcomfort en
              gelijkmatige bandenslijtage.
            </p>
          </FadeIn>
          <FadeIn className="mt-10" delay={0.25}>
            <Button href="/auto-uitlijnen" variant="dark">
              Ontdek uitlijnen
            </Button>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

export function Specialties() {
  return (
    <section id="diensten" aria-label="Onze specialiteiten">
      <TyresExperience />
      <AlignmentExperience />
    </section>
  );
}
