import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactDetails } from "./ContactDetails";
import { MapEmbed } from "./MapEmbed";
import { business } from "@/content/site";

export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const callHref = business.phoneE164 ? `tel:${business.phoneE164}` : "#contactgegevens";
  const mailHref = business.email ? `mailto:${business.email}` : "#formulier";

  return (
    <section aria-labelledby="contact-title" className="grain relative overflow-hidden bg-night pt-28 pb-24 md:pt-36 3xl:pt-44">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgb(255_31_46/0.14),transparent_70%)]" />
      <div className="container-wide relative">
        <Eyebrow className="mb-8">
          Contact
        </Eyebrow>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <RevealLines
            as={headingLevel}
            id="contact-title"
            className="font-display text-giga lg:col-span-12"
            lines={[
              "Ready for",
              <span key="l2">
                the road<span className="text-red">?</span>
              </span>,
            ]}
          />
          <FadeIn className="lg:col-span-6">
            <p className="text-lead text-silver">
              Neem contact op met Autobalans voor autobanden of een professionele wieluitlijning.
            </p>
          </FadeIn>
        </div>

        <FadeIn className="mt-14 grid gap-3 sm:grid-cols-3 lg:max-w-4xl" delay={0.1}>
          <Button href={callHref} icon="phone" className="w-full">
            Bel ons
          </Button>
          <Button href="#formulier" variant="light" className="w-full">
            Maak een afspraak
          </Button>
          <Button href={mailHref} variant="ghost" icon="mail" className="w-full">
            Stuur een bericht
          </Button>
        </FadeIn>

        <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <h3 className="font-display-narrow mb-8 text-2xl text-white">Contactgegevens</h3>
            <ContactDetails />
            <div className="mt-10">
              <MapEmbed />
            </div>
          </div>
          <div id="formulier" className="scroll-mt-28 lg:col-span-7">
            <div className="bg-graphite/80 p-6 ring-1 ring-white/[0.06] sm:p-10 xl:p-14">
              <h3 className="font-display-narrow text-2xl text-white">Stuur een aanvraag</h3>
              <p className="mt-3 mb-12 text-silver">
                Vul het formulier in en wij nemen zo snel mogelijk contact met u op.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
