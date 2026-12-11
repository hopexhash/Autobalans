"use client";

import { useState } from "react";
import { Tread, type TreadKind } from "@/components/visuals/Tread";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { appointmentHref } from "@/content/site";

const tyres: {
  kind: TreadKind;
  name: string;
  climate: string;
  text: string;
  points: string[];
}[] = [
  {
    kind: "summer",
    name: "Zomerbanden",
    climate: "Warm · droog & nat",
    text: "Een stuggere rubbermenging en een profiel met brede langsgroeven voor precieze besturing, korte remwegen en een goede waterafvoer bij hogere temperaturen.",
    points: ["Direct stuurgevoel", "Grip bij warm weer", "Stabiel bij hogere snelheid"],
  },
  {
    kind: "winter",
    name: "Winterbanden",
    climate: "Koud · sneeuw & slush",
    text: "Een zachtere rubbermenging die soepel blijft bij lage temperaturen, met veel lamellen die grip zoeken op natte, koude, besneeuwde en gladde wegen.",
    points: ["Soepel bij kou", "Veel lamellen", "Herkenbaar aan het 3PMSF-symbool"],
  },
  {
    kind: "allseason",
    name: "All-seasonbanden",
    climate: "Het hele jaar",
    text: "Een compromis tussen zomer- en winterband voor wie het hele jaar op dezelfde set wil rijden. Ideaal bij een gemiddeld rijpatroon in een gematigd klimaat.",
    points: ["Geen seizoenswissel", "Veelzijdig profiel", "Vaak met 3PMSF-symbool"],
  },
];

export function TyreRange({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  const [active, setActive] = useState(0);

  return (
    <section id="bandentypes" aria-labelledby="tyres-title" className="grain relative overflow-hidden bg-ink py-28 md:py-36 3xl:py-44">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-8">
              Bandentypes
            </Eyebrow>
            <RevealLines
              as={headingLevel}
              id="tyres-title"
              className="font-display text-h2"
              lines={[
                "Uw auto.",
                "Uw weg.",
                <span key="g" className="text-red">
                  Uw grip.
                </span>,
              ]}
            />
          </div>
          <FadeIn className="lg:col-span-4">
            <p className="text-lead text-silver">
              De juiste band hangt af van uw auto, uw rijstijl en de omstandigheden waarin u rijdt. Wij adviseren u
              over het type én over verschillende bandenmerken die passen bij uw situatie.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-16 flex flex-col gap-3 lg:h-[min(78vh,760px)] lg:flex-row 3xl:h-[min(78vh,900px)]">
          {tyres.map((t, i) => {
            const isActive = active === i;
            return (
              <li
                key={t.kind}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "theme-dark group relative min-h-[520px] overflow-hidden bg-graphite transition-[flex-grow] duration-700 ease-out-expo lg:min-h-0",
                  isActive ? "lg:grow-[2.2]" : "lg:grow",
                  "lg:basis-0",
                )}
              >
                {/* Tread visual */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 right-0 w-[56%] transition-transform duration-[1.2s] ease-out-expo [mask-image:linear-gradient(to_left,#000_40%,transparent)] lg:w-[62%]",
                    isActive ? "lg:scale-105" : "lg:scale-100",
                  )}
                >
                  <Tread kind={t.kind} className="h-full w-full" height={1400} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_60%_25%,rgb(255_255_255/0.16),transparent_60%)]" />
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                <div className="relative flex h-full flex-col justify-between p-7 sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-red">0{i + 1}</span>
                    <span className="eyebrow text-silver">{t.climate}</span>
                  </div>
                  <div className="mt-auto max-w-md pt-40">
                    <h3 className="font-display-narrow text-[clamp(1.6rem,1.75vw,2.6rem)] leading-none text-white max-lg:text-[clamp(1.8rem,7vw,2.6rem)]">{t.name}</h3>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo",
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-5 leading-relaxed text-silver">{t.text}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {t.points.map((p) => (
                            <li key={p} className="border border-white/15 px-3 py-1.5 font-mono text-[0.65rem] tracking-[0.14em] text-white uppercase">
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              </li>
            );
          })}
        </ul>

        <FadeIn className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <p className="max-w-2xl text-silver">
            <strong className="font-semibold text-white">Twijfelt u welke band bij u past?</strong> Wij kijken samen
            met u naar uw auto, het gebruik en uw wensen – en geven een eerlijk advies.
          </p>
          <Button href={appointmentHref} icon="phone">
            Bel voor advies
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
