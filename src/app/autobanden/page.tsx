import type { Metadata } from "next";
import { ogImage, appointmentHref } from "@/content/site";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { TyreRange } from "@/components/sections/TyreRange";
import { KentekenCheck } from "@/components/sections/KentekenCheck";
import { Process } from "@/components/sections/Process";
import { Faq, type FaqItem } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import bandenopslag from "../../../public/images/autobalans-bandenopslag.jpg";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

const description =
  "Autobanden kopen of vervangen? Autobalans adviseert over zomer-, winter- en all-seasonbanden die passen bij uw auto en rijstijl. Vraag advies of een offerte aan.";

export const metadata: Metadata = {
  title: "Autobanden kopen & vervangen",
  description,
  alternates: { canonical: "/autobanden" },
  openGraph: { title: "Autobanden kopen & vervangen | Autobalans", description, url: "/autobanden", images: [ogImage] },
};

const faqs: FaqItem[] = [
  {
    q: "Hoe weet ik welke bandenmaat mijn auto nodig heeft?",
    a: "De bandenmaat staat op de zijwand van uw huidige band, bijvoorbeeld 205/55 R16 91V. Dat betekent: 205 mm breed, een wanghoogte van 55% van de breedte, radiaalband (R) voor een velg van 16 inch, gevolgd door de loadindex (91) en de snelheidsindex (V). U vindt de toegestane maten ook in het instructieboekje of op een sticker in de deurstijl of tankklep.",
  },
  {
    q: "Wat is de minimale profieldiepte van autobanden?",
    a: "In Nederland is de wettelijke minimale profieldiepte 1,6 millimeter. Omdat de prestaties op nat wegdek al eerder merkbaar afnemen, adviseren veel experts om banden eerder te vervangen. Wij meten de profieldiepte graag voor u en geven een eerlijk advies.",
  },
  {
    q: "Wat is het verschil tussen zomer-, winter- en all-seasonbanden?",
    a: "Zomerbanden hebben een stuggere rubbermenging voor optimale grip en stuurprecisie bij hogere temperaturen. Winterbanden blijven soepel bij kou en hebben veel lamellen voor grip op koude, natte en besneeuwde wegen. All-seasonbanden combineren eigenschappen van beide en zijn bedoeld om het hele jaar mee te rijden.",
  },
  {
    q: "Zijn winterbanden verplicht in Nederland?",
    a: "Nee, in Nederland geldt geen algemene winterbandenplicht. In verschillende andere Europese landen, zoals Duitsland, gelden wel regels voor winterse omstandigheden. Gaat u op reis, controleer dan vooraf de regels van uw bestemming en de landen waar u doorheen rijdt.",
  },
  {
    q: "Hoe oud is mijn band?",
    a: "De productiedatum staat in de DOT-code op de zijwand. De laatste vier cijfers geven de productieweek en het jaar aan: 2320 betekent bijvoorbeeld week 23 van 2020. Ook een band met voldoende profiel kan door ouderdom uitdrogen en scheurtjes vertonen.",
  },
  {
    q: "Moet ik mijn auto laten uitlijnen bij nieuwe banden?",
    a: "Het is verstandig om bij nieuwe banden de uitlijning te laten controleren, zeker als uw oude banden ongelijkmatig waren versleten. Een correcte uitlijning helpt uw nieuwe banden gelijkmatig te laten slijten.",
  },
];

export default function AutobandenPage() {
  return (
    <>
      <ServiceJsonLd name="Autobanden" description={description} path="/autobanden" />
      <PageHero
        eyebrow="Autobanden"
        crumbs={[{ name: "Autobanden", path: "/autobanden" }]}
        lines={[
          "Autobanden",
          <span key="l2">
            kopen &amp; <span className="text-red">vervangen.</span>
          </span>,
        ]}
        intro={
          <p>
            Op zoek naar nieuwe autobanden? Wij helpen u bij het vinden van de juiste banden voor uw auto. Kwaliteit,
            veiligheid en rijcomfort staan centraal.
          </p>
        }
        image={bandenopslag}
        imagePosition="50% 40%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={appointmentHref} icon="phone">
            Bel voor een offerte
          </Button>
          <Button href="#bandentypes" variant="ghost">
            Bekijk bandentypes
          </Button>
        </div>
      </PageHero>

      <KentekenCheck />

      <InfoGrid
        id="waarom"
        tone="light"
        eyebrow="Waarom kwaliteitsbanden"
        lines={["Het enige contact", <span key="l2">met de <span className="text-red">weg.</span></span>]}
        intro={
          <p>
            Per band raakt maar een klein oppervlak het wegdek – ongeveer zo groot als een ansichtkaart. Via die vier
            contactvlakken verloopt alles: sturen, remmen en accelereren.
          </p>
        }
        items={[
          { title: "Grip & remweg", text: "Rubbermenging en profiel bepalen hoeveel grip uw auto heeft, zeker op nat wegdek." },
          { title: "Stabiliteit", text: "Goede banden zorgen voor een voorspelbaar stuurgedrag, in de bocht én op de snelweg." },
          { title: "Comfort & geluid", text: "Bandenkeuze beïnvloedt hoe stil en comfortabel uw auto rijdt." },
          {
            title: "EU-bandenlabel",
            text: "Het label toont onder meer de rolweerstand (brandstofefficiëntie), de grip op nat wegdek en het rolgeluid. Wij leggen graag uit wat de waarden betekenen.",
          },
        ]}
      />

      <TyreRange />

      <InfoGrid
        id="vervangen"
        eyebrow="Autobanden vervangen"
        lines={["Wanneer is het", <span key="l2">tijd voor <span className="text-red">nieuwe banden?</span></span>]}
        items={[
          { title: "Profieldiepte", text: "Wettelijk minimum in Nederland is 1,6 mm. Minder profiel betekent minder waterafvoer en een langere remweg op nat wegdek." },
          { title: "Ouderdom", text: "Rubber veroudert. Scheurtjes in de zijwand of het profiel zijn een signaal om de banden te laten controleren." },
          { title: "Schade", text: "Een bult, snede of beschadiging in de zijwand vraagt om directe controle – rijd hier niet mee door." },
          {
            title: "Ongelijke slijtage",
            text: (
              <>
                Slijt een band aan één kant sneller? Dan kan de uitlijning afwijken.{" "}
                <Link href="/auto-uitlijnen" className="text-white underline underline-offset-4 hover:text-red">
                  Lees meer over uitlijnen
                </Link>
                .
              </>
            ),
          },
        ]}
      />

      <Process />
      <Faq items={faqs} />
      <CtaBand
        title="Op zoek naar nieuwe autobanden?"
        text="Bel ons en vertel welke auto u rijdt en waar u naar op zoek bent. Wij geven u direct een passend advies."
        button="Bel voor een offerte"
        href={appointmentHref}
      />
    </>
  );
}
