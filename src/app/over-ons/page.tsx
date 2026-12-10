import type { Metadata } from "next";
import { ogImage, appointmentHref } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { Pillars } from "@/components/sections/Pillars";
import { Process } from "@/components/sections/Process";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { CtaBand } from "@/components/sections/CtaBand";
import { TextLink } from "@/components/ui/Button";
import pand from "../../../public/images/autobalans-pand.jpg";

const description =
  "Maak kennis met Autobalans: uw partner voor kwalitatieve autobanden en professionele wieluitlijning, met persoonlijke service en aandacht voor iedere auto.";

export const metadata: Metadata = {
  title: "Over Autobalans",
  description,
  alternates: { canonical: "/over-ons" },
  openGraph: { title: "Over Autobalans", description, url: "/over-ons", images: [ogImage] },
};

export default function OverOnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        crumbs={[{ name: "Over ons", path: "/over-ons" }]}
        lines={[
          "Autobalans.",
          "Uw partner voor",
          <span key="l3" className="text-red">
            banden en uitlijning.
          </span>,
        ]}
        intro={
          <>
            <p>
              Bij Autobalans draait alles om twee dingen die direct bepalen hoe uw auto aanvoelt op de weg: de banden
              en de uitlijning. Daar richten wij ons volledig op – met vakkennis, de juiste apparatuur en aandacht voor
              detail.
            </p>
            <p className="mt-6">
              Wij geloven in eerlijk advies en persoonlijk contact. Wij nemen de tijd om uw wensen te begrijpen, leggen
              uit wat wij zien en adviseren alleen wat uw auto echt nodig heeft.
            </p>
          </>
        }
        image={pand}
        imagePosition="55% 50%"
      />

      <InfoGrid
        id="focus"
        tone="light"
        eyebrow="Onze focus"
        lines={["Gespecialiseerd", <span key="l2">in <span className="text-red">grip & controle.</span></span>]}
        items={[
          {
            title: "Autobanden",
            text: (
              <>
                <p>Advies over zomer-, winter- en all-seasonbanden die passen bij uw auto, rijstijl en budget.</p>
                <TextLink href="/autobanden" className="mt-6 text-ink">
                  Meer over autobanden
                </TextLink>
              </>
            ),
          },
          {
            title: "Auto uitlijnen",
            text: (
              <>
                <p>Nauwkeurig meten en afstellen van spoor, camber en caster volgens de specificaties van uw auto.</p>
                <TextLink href="/auto-uitlijnen" className="mt-6 text-ink">
                  Meer over uitlijnen
                </TextLink>
              </>
            ),
          },
          {
            title: "Persoonlijk advies",
            text: <p>Duidelijke uitleg, eerlijke adviezen en korte lijnen. Bij ons weet u waar u aan toe bent.</p>,
          },
        ]}
      />

      <Pillars />
      <BrandStatement />
      <Process />
      <CtaBand
        title="Kennismaken?"
        text="Heeft u een vraag over uw banden of de uitlijning van uw auto? Wij helpen u graag verder."
        button="Bel ons"
        href={appointmentHref}
      />
    </>
  );
}
