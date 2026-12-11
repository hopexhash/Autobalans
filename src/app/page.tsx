import type { Metadata } from "next";
import { ogImage } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { ContactSection } from "@/components/sections/ContactSection";
import { Workshop } from "@/components/sections/Workshop";
import { KentekenCheck } from "@/components/sections/KentekenCheck";

export const metadata: Metadata = {
  title: { absolute: "Autobalans | Autobanden kopen & auto uitlijnen in Amsterdam" },
  description:
    "Autobanden kopen of vervangen en uw auto laten uitlijnen bij Autobalans. Zomer-, winter- en all-seasonbanden, nauwkeurige wieluitlijning en persoonlijk advies.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Autobalans — Autobanden & wieluitlijning in Amsterdam",
    description: "Kwalitatieve autobanden en nauwkeurige wieluitlijning. Alles voor optimale grip, controle en rijcomfort.",
    url: "/",
    images: [ogImage],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <KentekenCheck />
      <Workshop />
      <ContactSection />
    </>
  );
}
