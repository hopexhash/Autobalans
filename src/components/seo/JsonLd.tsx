import { business, hasAddress, siteUrl } from "@/content/site";

function Script({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inlined; `<` is escaped to prevent breaking out of the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * LocalBusiness structured data. Only verified fields from
 * `src/content/site.ts` are included — empty fields are omitted.
 */
export function LocalBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${siteUrl}/#organization`,
    name: business.name,
    url: siteUrl,
    description: business.description,
    logo: `${siteUrl}/icon.svg`,
    image: [
      `${siteUrl}/images/autobalans-pand.jpg`,
      `${siteUrl}/images/autobalans-werkplaats.jpg`,
      `${siteUrl}/opengraph-image`,
    ],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Autobanden", url: `${siteUrl}/autobanden` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Auto uitlijnen", url: `${siteUrl}/auto-uitlijnen` } },
    ],
  };
  if (business.legalName) data.legalName = business.legalName;
  if (business.phoneE164) data.telephone = business.phoneE164;
  if (business.email) data.email = business.email;
  if (hasAddress) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.postalCode,
      addressLocality: business.address.city,
      addressCountry: business.address.country,
    };
  }
  if (business.openingHours) {
    data.openingHoursSpecification = business.openingHours
      .filter((row) => row.opens && row.closes)
      .map((row) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.days.map((d) => `https://schema.org/${d}`),
        opens: row.opens,
        closes: row.closes,
      }));
  }
  if (business.social.length) data.sameAs = business.social.map((s) => s.href);

  return <Script data={data} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${siteUrl}${item.path}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${siteUrl}${path}`,
        areaServed: { "@type": "Country", name: "Nederland" },
        provider: { "@id": `${siteUrl}/#organization` },
      }}
    />
  );
}
