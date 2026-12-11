import Image from "next/image";
import workshop from "../../../public/images/autobalans-werkplaats.jpg";
import { Button } from "@/components/ui/Button";
import { RevealLines } from "@/components/ui/Reveal";
import { appointmentHref } from "@/content/site";

const trust = ["Kwalitatieve autobanden", "Autobanden vervangen", "Precisie uitlijning"];

export function Hero() {
  // Parallax while scrolling past the hero is pure CSS (scroll-driven
  // animations, see .parallax-* in globals.css): desktop pointers only.
  return (
    <section
      aria-labelledby="hero-title"
      className="theme-dark grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-[var(--header-h)]"
    >
      {/* Background photo: the Autobalans workshop */}
      <div
        aria-hidden="true"
        className="parallax-hero-photo absolute inset-x-0 top-0 -z-20 h-[100lvh] min-h-full lg:inset-y-0 lg:top-[var(--header-h)] lg:h-auto lg:min-h-0 lg:left-auto lg:w-[54%] lg:[mask-image:linear-gradient(90deg,transparent,#000_35%)] 3xl:w-[46%]"
      >
        <Image
          src={workshop}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 54vw, 100vw"
          quality={90}
          placeholder="blur"
          className="object-cover lg:animate-[hero-zoom_2.4s_var(--ease-out-expo)_both] object-[62%_18%] lg:object-[50%_6%]"
        />
      </div>

      {/* Darkening for legibility + brand lighting */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-ink/40 lg:bg-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/50 to-ink lg:bg-[linear-gradient(90deg,var(--color-ink)_44%,rgb(6_7_9/0.55)_58%,rgb(6_7_9/0.12)_80%,transparent)] 3xl:bg-[linear-gradient(90deg,var(--color-ink)_52%,rgb(6_7_9/0.55)_64%,rgb(6_7_9/0.1)_85%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_45%,#000,transparent_75%)]" />
      </div>


      <div className="parallax-hero-text container-wide relative flex flex-1 flex-col justify-center pt-10 pb-14 max-sm:pt-8 max-sm:pb-8 lg:py-16">
        <div className="max-w-[min(100%,62rem)] max-sm:flex max-sm:flex-1 max-sm:flex-col max-sm:text-center 3xl:max-w-[80rem]">
          <h1 id="hero-title" className="max-sm:mt-auto">
            <span className="eyebrow animate-rise mb-7 max-[374px]:tracking-[0.2em] flex items-center gap-3 max-sm:justify-center text-silver [animation-delay:0.15s]">
              Autobanden vervangen &amp; uitlijnen
            </span>
            <RevealLines
              as="span"
              immediate
              delay={0.25}
              className="block font-display text-hero"
              lines={[
                <span key="a" className="text-red">
                  <span className="text-logo">Rijd</span> met
                </span>,
                <>
                  perfecte <span className="text-logo">grip</span>
                  <span className="text-red">.</span>
                </>,
              ]}
            />
          </h1>

          <p className="animate-rise mt-6 max-w-[30rem] max-sm:mx-auto font-sans text-[1.0625rem] leading-relaxed font-normal text-silver [animation-delay:0.7s] md:mt-8 md:text-xl">
            Van hoogwaardige autobanden tot uiterst nauwkeurige wieluitlijning. Wij zorgen voor optimale grip,
            maximale controle en comfortabel rijgedrag.
          </p>

          <div className="animate-rise mt-10 flex flex-col gap-3 max-sm:mt-8 [animation-delay:0.85s] sm:flex-row sm:flex-wrap sm:gap-4">
            <Button href={appointmentHref} icon="arrow" variant="logo">
              Bel direct voor een afspraak
            </Button>
            <Button href="#contact" variant="ghost">
              Openingstijden & route
            </Button>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="relative animate-[fade-in_1.2s_ease-out_0.7s_both] border-t border-white/[0.08] bg-ink/40 backdrop-blur-md">
        <div className="container-wide flex items-stretch">
          <ul className="flex flex-1 flex-wrap gap-x-5 gap-y-2 py-4 max-sm:flex-col max-sm:items-center sm:grid sm:grid-cols-3 sm:gap-0 sm:py-0">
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
            href="#werkplaats"
            className="hidden items-center gap-4 border-l border-white/[0.08] pl-8 font-mono text-[0.7rem] tracking-[0.2em] text-mist uppercase transition-colors hover:text-white lg:flex"
          >
            Ontdek
            <span className="relative block h-8 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-0 animate-[scroll-cue_2.4s_var(--ease-in-out-quart)_infinite] bg-red" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
