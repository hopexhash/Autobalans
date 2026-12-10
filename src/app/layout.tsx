import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { FloatingCall } from "@/components/layout/FloatingCall";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { ogImage, siteUrl } from "@/content/site";

const archivo = localFont({
  src: "../fonts/archivo-variable.woff2",
  variable: "--font-archivo",
  // Subset + instanced to the axes the design uses (wght 800–850, wdth 100–118%).
  weight: "800 850",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "100% 118%" }],
});

const inter = localFont({
  src: "../fonts/inter-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-variable.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Autobalans | Autobanden & wieluitlijning – Precisie in beweging",
    template: "%s | Autobalans",
  },
  description:
    "Autobanden kopen, autobanden vervangen of uw auto laten uitlijnen? Autobalans staat voor kwalitatieve autobanden, nauwkeurige wieluitlijning en persoonlijk advies.",
  applicationName: "Autobalans",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Autobalans",
    url: "/",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#060709",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 bg-red px-4 py-3 font-mono text-xs tracking-widest text-white uppercase focus:translate-y-0"
        >
          Naar de inhoud
        </a>
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingCall />
        </MotionConfig>
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
