import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";

const pillars = [
  { title: "Precision", nl: "Precisie", text: "Nauwkeurigheid bij iedere uitlijning.", icon: "M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" },
  { title: "Quality", nl: "Kwaliteit", text: "Aandacht voor kwalitatieve autobanden.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" },
  { title: "Experience", nl: "Service", text: "Professionele en persoonlijke service.", icon: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 3-5 6-5s6 2 6 5m0-5c1-.6 1.9-1 3-1 3 0 5 2 5 5" },
  { title: "Trust", nl: "Vertrouwen", text: "Een betrouwbare partner voor uw auto.", icon: "M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" },
];

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="relative bg-ink py-28 md:py-36 3xl:py-44">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-8">
              Waarom Autobalans
            </Eyebrow>
            <RevealLines
              as="h2"
              id="pillars-title"
              className="font-display text-h2"
              lines={[
                "Uw auto verdient",
                <span key="l2">
                  de juiste <span className="text-red">aandacht.</span>
                </span>,
              ]}
            />
          </div>
          <FadeIn className="lg:col-span-4">
            <p className="text-lead text-silver">
              Geen standaardwerk, maar een zorgvuldige aanpak. Wij nemen de tijd om te luisteren, te meten en uit te
              leggen wat uw auto nodig heeft.
            </p>
          </FadeIn>
        </div>

        <ol className="mt-16 grid border-t border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {pillars.map((p, i) => (
            <FadeIn
              as="li"
              key={p.title}
              delay={i * 0.08}
              className="group relative flex min-h-[300px] flex-col border-b border-white/10 py-10 sm:px-8 sm:[&:nth-child(odd)]:pl-0 xl:border-r xl:last:border-r-0 xl:[&:nth-child(odd)]:pl-8 xl:first:pl-0 sm:[&:nth-child(odd)]:border-r"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-outline text-6xl leading-none text-white/25 transition-colors duration-500 group-hover:text-red">
                  0{i + 1}
                </span>
                <svg viewBox="0 0 24 24" className="h-7 w-7 text-silver transition-transform duration-700 ease-out-expo group-hover:rotate-90 group-hover:text-red" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={p.icon} />
                </svg>
              </div>
              <h3 className="mt-auto pt-16 font-display text-3xl text-white">
                {p.title}
                <span className="sr-only"> – {p.nl}</span>
              </h3>
              <p className="eyebrow mt-2 text-red" aria-hidden="true">
                {p.nl}
              </p>
              <p className="mt-4 text-silver">{p.text}</p>
              <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
