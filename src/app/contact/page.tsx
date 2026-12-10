import type { Metadata } from "next";
import { ogImage } from "@/content/site";
import { ContactSection } from "@/components/sections/ContactSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact & afspraak maken",
  description:
    "Bel Autobalans voor autobanden of het uitlijnen van uw auto. Afspraken maakt u telefonisch. Heining 85, Amsterdam.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & afspraak maken | Autobalans",
    description: "Bel ons voor een afspraak voor autobanden of het uitlijnen van uw auto.",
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
