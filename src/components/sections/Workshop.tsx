import Image, { type StaticImageData } from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, MaskReveal, RevealLines } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { appointmentHref, fullAddress } from "@/content/site";
import pand from "../../../public/images/autobalans-pand.jpg";
import opslag from "../../../public/images/autobalans-bandenopslag.jpg";
import uitlijn from "../../../public/images/autobalans-uitlijncomputer.jpg";

function Photo({
  src,
  alt,
  index,
  caption,
  sizes,
  className,
  delay = 0,
}: {
  src: StaticImageData;
  alt: string;
  index: string;
  caption: string;
  sizes: string;
  className?: string;
  delay?: number;
}) {
  return (
    <figure className={className}>
      <MaskReveal delay={delay} className="group relative h-full overflow-hidden bg-graphite">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          quality={90}
          placeholder="blur"
          className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
        <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 p-5 md:p-6">
          <span className="eyebrow text-red">{index}</span>
          <span className="h-px w-6 bg-snow/60" aria-hidden="true" />
          <span className="eyebrow text-snow">{caption}</span>
        </figcaption>
      </MaskReveal>
    </figure>
  );
}

/** Real photos of the Autobalans premises: building, tyre storage and alignment equipment. */
export function Workshop() {
  return (
    <section id="werkplaats" aria-labelledby="werkplaats-title" className="grain relative isolate overflow-hidden bg-ink py-24 md:py-36">
      <div className="container-wide">
        <div className="mb-14 grid gap-10 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-8">De werkplaats</Eyebrow>
            <RevealLines
              as="h2"
              id="werkplaats-title"
              className="font-display text-h2"
              lines={["Welkom in", <span key="l2" className="text-red">onze werkplaats.</span>]}
            />
          </div>
          <FadeIn className="lg:col-span-5" delay={0.15}>
            <p className="text-lead text-silver">
              Hier liggen de banden op voorraad en staat de uitlijnapparatuur klaar.
              {fullAddress && (
                <>
                  {" "}
                  U vindt ons aan de <span className="text-white">{fullAddress}</span>.
                </>
              )}
            </p>
            <div className="mt-8">
              <Button href={appointmentHref} icon="phone">
                Bel voor een afspraak
              </Button>
            </div>
          </FadeIn>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          <Photo
            src={pand}
            alt="Het pand van Autobalans aan de Heining 85 in Amsterdam, met de open werkplaatsdeur en een vlag met 'Banden'"
            index="01"
            caption="Het pand"
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto"
          />
          <Photo
            src={uitlijn}
            alt="Uitlijncomputer in de werkplaats van Autobalans"
            index="02"
            caption="Wieluitlijning"
            sizes="(min-width: 768px) 41vw, 100vw"
            className="aspect-[4/3] md:col-span-5"
            delay={0.12}
          />
          <Photo
            src={opslag}
            alt="Bandenopslag van Autobalans: nieuwe banden op de bovenverdieping en stellingen met banden eronder"
            index="03"
            caption="Bandenopslag"
            sizes="(min-width: 768px) 41vw, 100vw"
            className="aspect-[4/3] md:col-span-5"
            delay={0.24}
          />
        </div>
      </div>
    </section>
  );
}
