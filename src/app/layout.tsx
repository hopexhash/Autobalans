import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { FloatingCall } from "@/components/layout/FloatingCall";
import { Splash } from "@/components/layout/Splash";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { ogImage, siteUrl } from "@/content/site";

// Poppins for headings, body and labels; Inter for the hero intro line.
const poppins = localFont({
  src: [
    { path: "../fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-var.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Autobalans | Autobanden & wieluitlijning in Amsterdam",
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
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${poppins.variable} ${inter.variable} antialiased`}>
      <head>
        {/* Warm up the Google Maps embed so the map is ready before it is scrolled to */}
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://maps.googleapis.com" crossOrigin="" />
      </head>
      <body>
        <Splash />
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
