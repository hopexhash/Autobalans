import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { appointmentHref } from "@/content/site";

const tyres = [
  { name: "Zomerbanden", text: "Grip en korte remweg bij warm weer." },
  { name: "Winterbanden", text: "Grip op koude, natte en besneeuwde wegen." },
  { name: "All-seasonbanden", text: "Eén set voor het hele jaar." },
];

export function TyreRange({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  return (
    <section id="bandentypes" aria-labelledby="tyres-title" className="grain relative overflow-hidden bg-ink py-20 md:py-28">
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
              De juiste band hangt af van uw auto en hoe u rijdt. Wij adviseren u graag.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-12 grid border-t border-white/10 md:grid-cols-3">
          {tyres.map((t, i) => (
            <FadeIn
              as="li"
              key={t.name}
              delay={i * 0.08}
              className="flex items-baseline gap-4 border-b border-white/10 py-6 md:border-b-0 md:py-8 md:pr-8 md:not-first:border-l md:not-first:pl-8"
            >
              <span className="w-6 shrink-0 font-mono text-xs text-red">0{i + 1}</span>
              <div>
                <h3 className="font-display-narrow text-xl text-white md:text-2xl">{t.name}</h3>
                <p className="mt-1 text-silver">{t.text}</p>
              </div>
            </FadeIn>
          ))}
        </ul>

        <FadeIn className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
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
