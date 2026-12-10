import type { Metadata } from "next";
import { ogImage } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Specialties } from "@/components/sections/Specialties";
import { WheelLab } from "@/components/sections/WheelLab";
import { AlignmentLab } from "@/components/sections/AlignmentLab";
import { TyreRange } from "@/components/sections/TyreRange";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { Pillars } from "@/components/sections/Pillars";
import { ContactSection } from "@/components/sections/ContactSection";
import { Workshop } from "@/components/sections/Workshop";

export const metadata: Metadata = {
  title: { absolute: "Autobalans | Autobanden kopen & auto uitlijnen – Precisie in beweging" },
  description:
    "Autobanden kopen of vervangen en uw auto laten uitlijnen bij Autobalans. Zomer-, winter- en all-seasonbanden, nauwkeurige wieluitlijning en persoonlijk advies.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Autobalans — Precisie in beweging",
    description: "Kwalitatieve autobanden en nauwkeurige wieluitlijning. Alles voor optimale grip, controle en rijcomfort.",
    url: "/",
    images: [ogImage],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Specialties />
      <WheelLab />
      <AlignmentLab />
      <TyreRange />
      <BrandStatement />
      <Pillars />
      <Workshop />
      <ContactSection />
    </>
  );
}
