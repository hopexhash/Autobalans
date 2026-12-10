import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, MaskReveal, RevealLines } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import uitlijncomputer from "../../../public/images/autobalans-uitlijncomputer.jpg";

function TyresExperience() {
  return (
    <div className="grain relative isolate overflow-hidden bg-graphite">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_85%_50%,rgb(255_31_46/0.16),transparent_65%)]" />

      <div className="container-wide relative grid items-center py-28 md:py-36 lg:grid-cols-12">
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
  return (
    <div className="relative overflow-hidden bg-paper text-ink">
      <div className="container-wide grid items-center gap-16 py-28 md:py-36 lg:grid-cols-12 lg:gap-8 3xl:py-44">
        <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5">
          <MaskReveal className="relative mx-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden bg-ink shadow-[0_40px_100px_-40px_rgb(0_0_0/0.35)] 3xl:max-w-[640px]">
            <Image
              src={uitlijncomputer}
              alt="Uitlijncomputer in de werkplaats van Autobalans"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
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
