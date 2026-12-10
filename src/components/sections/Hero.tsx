"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import workshop from "../../../public/images/autobalans-werkplaats.jpg";
import { Button } from "@/components/ui/Button";
import { RevealLines } from "@/components/ui/Reveal";
import { appointmentHref, callHref } from "@/content/site";
import { TOUCH_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

const trust = ["Kwalitatieve autobanden", "Professionele wieluitlijning", "Persoonlijke service"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Touch screens scroll on the compositor; scroll-linked JS transforms would
  // lag behind there, so the hero stays static on touch devices.
  const touch = useMediaQuery(TOUCH_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax on scroll (desktop only)
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-[var(--header-h)]"
    >
      {/* Background photo: the Autobalans workshop */}
      <motion.div
        aria-hidden="true"
        style={touch ? undefined : { y: photoY }}
        className="absolute inset-0 -z-20 lg:left-auto lg:w-[54%] lg:[mask-image:linear-gradient(90deg,transparent,#000_35%)] 3xl:w-[46%]"
      >
        <Image
          src={workshop}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 54vw, 100vw"
          quality={72}
          placeholder="blur"
          className="animate-[hero-zoom_2.4s_var(--ease-out-expo)_both] object-cover object-[62%_18%] lg:object-[50%_32%]"
        />
      </motion.div>

      {/* Darkening for legibility + brand lighting */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-ink/35 lg:bg-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/45 to-ink lg:bg-[linear-gradient(90deg,var(--color-ink)_44%,rgb(6_7_9/0.72)_58%,rgb(6_7_9/0.2)_80%,rgb(6_7_9/0.05))] 3xl:bg-[linear-gradient(90deg,var(--color-ink)_52%,rgb(6_7_9/0.7)_64%,rgb(6_7_9/0.15)_85%,rgb(6_7_9/0.05))]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_76%_92%,rgb(255_31_46/0.22),transparent_70%)]" />
        <div className="tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_45%,#000,transparent_75%)]" />
        {/* Alignment laser */}
        <div className="absolute inset-x-0 top-[62%] h-px max-lg:hidden">
          <div className="h-px w-full animate-[laser-sweep_9s_var(--ease-in-out-quart)_infinite] bg-gradient-to-r from-transparent via-red to-transparent shadow-[0_0_18px_2px_rgb(255_31_46/0.65)]" />
        </div>
      </div>


      <motion.div style={touch ? undefined : { y: textY, opacity: fade }} className="container-wide relative flex flex-1 flex-col justify-center pt-10 pb-14 lg:py-16">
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
            {/* On phones the floating call button takes over (see FloatingCall). */}
            {callHref && (
              <div className="max-lg:hidden">
                <Button href={callHref} variant="ghost" icon="phone">
                  Bel direct
                </Button>
              </div>
            )}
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
