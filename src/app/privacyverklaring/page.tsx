import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";
import { business, fullAddress, ogImage } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description: "Lees hoe Autobalans omgaat met uw persoonsgegevens en welke rechten u heeft.",
  alternates: { canonical: "/privacyverklaring" },
  openGraph: { title: "Privacyverklaring | Autobalans", url: "/privacyverklaring", images: [ogImage] },
};

function H2({ children }: { children: string }) {
  return <h2 className="mt-14 mb-4 font-display-narrow text-2xl text-white">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <article className="bg-ink pt-[calc(var(--header-h)+4rem)] pb-28">
      <div className="container-wide max-w-4xl leading-relaxed text-silver">
        <p className="eyebrow mb-6 text-mist">Juridisch</p>
        <h1 className="font-display text-h2 text-white max-sm:text-[8vw]">Privacyverklaring</h1>
        <p className="mt-10 text-lead">
          {business.name} respecteert uw privacy. In deze verklaring leggen wij uit welke persoonsgegevens wij
          verwerken, waarom wij dat doen en welke rechten u heeft.
        </p>

        <H2>Wie zijn wij</H2>
        <p>
          {business.legalName ?? business.name}
          <br />
          {fullAddress ?? <Placeholder>Bedrijfsadres volgt</Placeholder>}
          <br />
          KvK-nummer: {business.kvk ?? <Placeholder>KvK-nummer volgt</Placeholder>}
          <br />
          Telefoon: {business.phone ?? <Placeholder>Telefoonnummer volgt</Placeholder>}
        </p>

        <H2>Welke gegevens wij verwerken</H2>
        <p>
          Deze website heeft geen contactformulier en verzamelt geen persoonsgegevens via formulieren. Wanneer u ons
          belt voor een afspraak, noteren wij alleen wat daarvoor nodig is, zoals uw naam, telefoonnummer en de
          gegevens van uw auto.
        </p>

        <H2>Waarvoor wij uw gegevens gebruiken</H2>
        <p>
          Wij gebruiken deze gegevens uitsluitend om uw vraag te beantwoorden, een afspraak met u te maken of een
          offerte op te stellen. De grondslag hiervoor is uw verzoek (het nemen van precontractuele maatregelen) en ons
          gerechtvaardigd belang om op vragen te reageren.
        </p>

        <H2>Delen met derden</H2>
        <p>
          Wij verkopen uw gegevens nooit aan derden. Op de homepage en de contactpagina staat een kaart van Google Maps,
          en de knop &lsquo;Plan uw route&rsquo; opent Google Maps. Wanneer de kaart wordt getoond of u Google Maps
          opent, worden gegevens (zoals uw IP-adres) met Google gedeeld.
        </p>
        <p>
          Gebruikt u de kenteken-check, dan wordt het kenteken dat u invult vanuit uw browser opgezocht in de openbare
          voertuiggegevens van de RDW (opendata.rdw.nl). Daarbij ziet de RDW uw IP-adres. Wij slaan het kenteken niet
          op.
        </p>

        <H2>Bewaartermijn</H2>
        <p>
          Wij bewaren uw gegevens niet langer dan nodig is voor de afhandeling van uw vraag, tenzij een langere
          bewaartermijn wettelijk verplicht is.
        </p>

        <H2>Cookies</H2>
        <p>Deze website plaatst geen tracking- of advertentiecookies.</p>

        <H2>Uw rechten</H2>
        <p>
          U heeft het recht om uw gegevens in te zien, te laten corrigeren of te laten verwijderen, en om bezwaar te
          maken tegen de verwerking. Neem hiervoor contact met ons op. Ook kunt u een klacht indienen bij de
          Autoriteit Persoonsgegevens.
        </p>
      </div>
    </article>
  );
}
