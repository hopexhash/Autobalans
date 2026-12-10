import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { ContactDetails } from "./ContactDetails";
import { MapEmbed } from "./MapEmbed";
import { business, callHref, directionsHref } from "@/content/site";

/** Contact: Autobalans is reached by phone only (no e-mail, no contact form). */
export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section aria-labelledby="contact-title" className="grain relative overflow-hidden bg-night pt-28 pb-24 md:pt-36 3xl:pt-44">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgb(255_31_46/0.14),transparent_70%)]" />
      <div className="container-wide relative">
        <Eyebrow className="mb-8">Contact</Eyebrow>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <RevealLines
            as={headingLevel}
            id="contact-title"
            className="font-display text-giga lg:col-span-12"
            lines={[
              "Klaar voor",
              <span key="l2">
                de weg<span className="text-red">?</span>
              </span>,
            ]}
          />
          <FadeIn className="lg:col-span-6">
            <p className="text-lead text-silver">
              Bel ons voor een afspraak of advies over autobanden en wieluitlijning. U spreekt direct met ons.
            </p>
          </FadeIn>
        </div>

        {callHref && (
          <FadeIn className="mt-14" delay={0.1}>
            <a
              href={callHref}
              className="group inline-flex items-baseline gap-4 font-display text-[clamp(2.4rem,9vw,7.5rem)] leading-none text-white transition-colors hover:text-red"
            >
              <span className="sr-only">Bel Autobalans: </span>
              {business.phone}
              <span aria-hidden="true" className="text-red transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                →
              </span>
            </a>
          </FadeIn>
        )}

        <FadeIn className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.15}>
          {callHref && (
            <Button href={callHref} icon="phone">
              Bel voor een afspraak
            </Button>
          )}
          {directionsHref && (
            <Button href={directionsHref} variant="ghost">
              Plan uw route
            </Button>
          )}
        </FadeIn>

        <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <h3 className="font-display-narrow mb-8 text-2xl text-white">Contactgegevens</h3>
            <ContactDetails />
          </div>
          <div className="lg:col-span-7 lg:pt-16">
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
