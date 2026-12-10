import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";

const symptoms = [
  { title: "Auto trekt naar links of rechts", icon: "M4 12h12m-4-4 4 4-4 4M20 5v14" },
  { title: "Stuur staat niet recht", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-8 9h5l3 3 3-3h5" },
  { title: "Ongelijkmatige bandenslijtage", icon: "M6 3h12v18H6zM9 3v18M12 7l3 2-3 2 3 2-3 2" },
  { title: "Minder stabiele wegligging", icon: "M3 17c3-6 6 2 9-4s6 2 9-4" },
];

export function AlignmentSymptoms({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  return (
    <section id="symptomen" aria-labelledby="alignment-title" className="relative overflow-hidden bg-night py-28 md:py-36 3xl:py-44">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-8">
              Uitlijnen
            </Eyebrow>
            <RevealLines
              as={headingLevel}
              id="alignment-title"
              className="font-display text-h2"
              lines={[
                "Waar elke",
                <>
                  graad <span className="text-red">telt.</span>
                </>,
              ]}
            />
          </div>
          <FadeIn className="self-end lg:col-span-5">
            <p className="text-lead text-silver">
              Wieluitlijning gaat over hoeken van soms maar een fractie van een graad. Kleine afwijkingen ontstaan
              ongemerkt – door een stoeprand, een flinke kuil of werk aan de ophanging – en hebben invloed op
              stabiliteit, comfort en bandenslijtage.
            </p>
          </FadeIn>
        </div>

        {/* Symptoms */}
        <ul className="mt-16 grid border-t border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {symptoms.map((s, i) => (
            <FadeIn
              as="li"
              key={s.title}
              delay={i * 0.08}
              className="group relative flex items-start gap-5 border-b border-white/10 py-8 pr-6 sm:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0 xl:not-first:pl-8 sm:[&:nth-child(even)]:pl-8"
            >
              <span className="font-mono text-xs text-red">0{i + 1}</span>
              <div>
                <svg viewBox="0 0 24 24" className="mb-5 h-7 w-7 text-silver transition-colors group-hover:text-red" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
                <h3 className="text-lg leading-snug font-semibold text-white">{s.title}</h3>
              </div>
              <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
            </FadeIn>
          ))}
        </ul>

      </div>
    </section>
  );
}
