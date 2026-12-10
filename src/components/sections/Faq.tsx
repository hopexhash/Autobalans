import { FaqJsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealLines } from "@/components/ui/Reveal";

export type FaqItem = { q: string; a: string };

/** Accessible FAQ built on <details>, plus FAQPage structured data. */
export function Faq({ items, title = "Veelgestelde vragen" }: { items: FaqItem[]; title?: string }) {
  return (
    <section aria-labelledby="faq-title" className="bg-ink py-28 md:py-36">
      <FaqJsonLd faqs={items} />
      <div className="container-wide grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow className="mb-8">Vragen</Eyebrow>
          <RevealLines as="h2" id="faq-title" className="font-display text-h3" lines={[title]} />
        </div>
        <div className="border-t border-white/10 lg:col-span-8">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-white/10">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-white transition-colors hover:text-red [&::-webkit-details-marker]:hidden">
                <h3>{item.q}</h3>
                <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                  <span className="absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-500 group-open:rotate-90" />
                </span>
              </summary>
              <p className="max-w-3xl pb-8 leading-relaxed text-silver">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
