import type { Metadata } from "next";
import { ogImage, appointmentHref } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { AlignmentSymptoms } from "@/components/sections/AlignmentSymptoms";
import { Process } from "@/components/sections/Process";
import { Faq, type FaqItem } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import uitlijncomputer from "../../../public/images/autobalans-uitlijncomputer.jpg";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

const description =
  "Auto laten uitlijnen? Een correcte wieluitlijning zorgt voor een stabiele wegligging, een recht stuur en gelijkmatige bandenslijtage. Plan het bij Autobalans.";

export const metadata: Metadata = {
  title: "Auto uitlijnen & wieluitlijning",
  description,
  alternates: { canonical: "/auto-uitlijnen" },
  openGraph: { title: "Auto uitlijnen & wieluitlijning | Autobalans", description, url: "/auto-uitlijnen", images: [ogImage] },
};

const faqs: FaqItem[] = [
  {
    q: "Wat is wieluitlijning?",
    a: "Bij wieluitlijning worden de hoeken van de wielen gemeten en waar nodig afgesteld, zodat ze correct ten opzichte van elkaar en van de carrosserie staan. Het gaat onder meer om spoor, camber en caster (naloop), volgens de specificaties van de fabrikant.",
  },
  {
    q: "Hoe merk ik dat mijn auto uitgelijnd moet worden?",
    a: "Veelvoorkomende signalen zijn: de auto trekt naar links of rechts, het stuur staat niet recht als u rechtuit rijdt, de banden slijten ongelijkmatig of de auto voelt minder stabiel aan.",
  },
  {
    q: "Wanneer is het verstandig om de uitlijning te laten controleren?",
    a: "Na een flinke klap tegen een stoeprand of in een kuil, na vervanging van onderdelen van de besturing of ophanging, bij nieuwe banden en wanneer u een van de bekende symptomen merkt.",
  },
  {
    q: "Wat gebeurt er als ik niet laat uitlijnen?",
    a: "Een afwijkende uitlijning kan leiden tot snellere en ongelijkmatige bandenslijtage, een minder stabiel rijgedrag en een stuur dat niet recht staat. Dat gaat ten koste van comfort en kan op termijn extra kosten voor banden opleveren.",
  },
  {
    q: "Wat is het verschil tussen uitlijnen en balanceren?",
    a: "Bij uitlijnen worden de hoeken van de wielen ten opzichte van elkaar en de auto afgesteld. Bij balanceren wordt de gewichtsverdeling van een wiel gecorrigeerd zodat het trillingsvrij draait. Trillingen in het stuur bij hogere snelheid wijzen vaak op onbalans, een scheef stuur of trekken naar één kant vaker op de uitlijning.",
  },
];

export default function UitlijnenPage() {
  return (
    <>
      <ServiceJsonLd name="Auto uitlijnen" description={description} path="/auto-uitlijnen" />
      <PageHero
        eyebrow="Wieluitlijning"
        crumbs={[{ name: "Auto uitlijnen", path: "/auto-uitlijnen" }]}
        lines={[
          "Auto uitlijnen.",
          <span key="l2" className="text-red">
            Rijdt hij nog zoals het hoort?
          </span>,
        ]}
        intro={
          <p>
            Een correcte wieluitlijning zorgt voor een stabiele wegligging en helpt onnodige bandenslijtage te
            voorkomen. Wij zorgen ervoor dat uw auto nauwkeurig wordt uitgelijnd.
          </p>
        }
        image={uitlijncomputer}
        imagePosition="45% 50%"
      >
        <div className="flex w-fit flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={appointmentHref} icon="phone">
            Bel voor een afspraak
          </Button>
          <Button href="#symptomen" variant="ghost">
            Herken de symptomen
          </Button>
        </div>
      </PageHero>

      <AlignmentSymptoms />

      <InfoGrid
        id="metingen"
        tone="light"
        eyebrow="Wat wordt er gemeten"
        lines={["Drie hoeken,", <span key="l2">één <span className="text-red">resultaat.</span></span>]}
        intro={<p>Bij een wieluitlijning worden de belangrijkste wielhoeken gemeten en afgesteld volgens de fabrieksspecificaties van uw auto.</p>}
        items={[
          { title: "Spoor", text: "De hoek waarin de wielen, van bovenaf gezien, naar elkaar toe of van elkaar af wijzen. Grote invloed op bandenslijtage en rechtuitstabiliteit." },
          { title: "Camber", text: "De kanteling van het wiel ten opzichte van de verticaal, van voren gezien. Bepaalt mede hoe het contactvlak van de band belast wordt." },
          { title: "Caster (naloop)", text: "De hoek van de fusee-as, van opzij gezien. Draagt bij aan rechtuitstabiliteit en het terugveren van het stuur na een bocht." },
        ]}
      />

      <InfoGrid
        id="voordelen"
        eyebrow="Waarom uitlijnen"
        lines={["Meer controle,", <span key="l2">minder <span className="text-red">slijtage.</span></span>]}
        items={[
          { title: "Gelijkmatige slijtage", text: "Banden slijten over de volle breedte en gaan daardoor langer mee." },
          { title: "Stabiele wegligging", text: "Uw auto loopt rechtuit en reageert voorspelbaar op stuurbewegingen." },
          { title: "Recht stuur", text: "Het stuur staat recht wanneer u rechtuit rijdt." },
          { title: "Rijcomfort", text: "Een correct afgestelde auto rijdt rustiger en prettiger." },
        ]}
      />

      <Process />
      <Faq items={faqs} />
      <CtaBand
        title="Plan uw uitlijning."
        text="Merkt u dat uw auto trekt, het stuur scheef staat of uw banden ongelijk slijten? Bel ons en plan direct een afspraak."
        button="Bel voor een afspraak"
        href={appointmentHref}
      />
    </>
  );
}
