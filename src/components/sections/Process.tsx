import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";

const steps = [
  { title: "Contact opnemen", text: "Neem contact met ons op voor informatie of een afspraak." },
  { title: "Advies", text: "Wij bekijken uw wensen en adviseren over de juiste oplossing." },
  { title: "Service", text: "Wij voeren de afgesproken werkzaamheden professioneel uit." },
  { title: "Veilig op weg", text: "Uw auto is klaar voor de volgende kilometers." },
];

/** Four-step process: horizontal timeline on desktop, vertical on mobile. */
export function Process() {
  return (
    <section aria-labelledby="process-title" className="relative bg-night py-28 md:py-36">
      <div className="container-wide">
        <Eyebrow className="mb-8">Werkwijze</Eyebrow>
        <RevealLines
          as="h2"
          id="process-title"
          className="font-display text-h2"
          lines={["Zo werkt het", <span key="r" className="text-red">in vier stappen.</span>]}
        />

        <ol className="relative mt-20 grid gap-0 lg:grid-cols-4 lg:gap-8">
          {/* connecting line */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          {steps.map((s, i) => (
            <FadeIn as="li" key={s.title} delay={i * 0.12} className="relative pb-14 pl-12 last:pb-0 lg:pb-0 lg:pt-14 lg:pl-0">
              <span aria-hidden="true" className="absolute top-0 left-0 grid h-[15px] w-[15px] place-items-center rounded-full bg-night ring-1 ring-red">
                <span className="h-[5px] w-[5px] rounded-full bg-red" />
              </span>
              <span className="font-display text-outline block text-6xl leading-none text-white/30">0{i + 1}</span>
              <h3 className="mt-6 font-display-narrow text-2xl text-white">{s.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-silver">{s.text}</p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
