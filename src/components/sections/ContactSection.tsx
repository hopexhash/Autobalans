import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { ContactDetails } from "./ContactDetails";
import { MapEmbed } from "./MapEmbed";
import { business, callHref, directionsHref } from "@/content/site";

/** Contact: Autobalans is reached by phone only (no e-mail, no contact form). */
export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-night py-16 md:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-20">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">Afspraak maken</Eyebrow>
          <RevealLines
            as={headingLevel}
            id="contact-title"
            className="font-display text-h2"
            lines={[
              <span key="l1">
                Bel ons<span className="text-red">.</span>
              </span>,
            ]}
          />
          <FadeIn className="mt-6">
            <p className="text-lead text-silver">U spreekt direct met ons over een afspraak of advies.</p>
          </FadeIn>
          {callHref && (
            <FadeIn className="mt-8" delay={0.1}>
              <a
                href={callHref}
                className="group inline-flex items-baseline gap-3 font-display text-[clamp(2rem,7vw,3.75rem)] leading-none text-white transition-colors hover:text-red"
              >
                <span className="sr-only">Bel Autobalans: </span>
                {business.phone}
              </a>
            </FadeIn>
          )}
          <FadeIn className="mt-8 flex w-fit flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap" delay={0.15}>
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
          <div className="mt-12">
            <ContactDetails />
          </div>
        </div>
        <div className="lg:col-span-7 lg:self-center">
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
