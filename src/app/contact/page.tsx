import type { Metadata } from "next";
import { ogImage } from "@/content/site";
import { ContactSection } from "@/components/sections/ContactSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact & afspraak maken",
  description:
    "Neem contact op met Autobalans voor autobanden of het uitlijnen van uw auto. Maak een afspraak, bel ons of stuur een bericht via het contactformulier.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & afspraak maken | Autobalans",
    description: "Maak een afspraak voor autobanden of het uitlijnen van uw auto, bel ons of stuur een bericht.",
    url: "/contact",
    images: [ogImage],
  },
};

export default function ContactPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <ContactSection headingLevel="h1" />
    </div>
  );
}
