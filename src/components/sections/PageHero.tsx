import Link from "next/link";
import type { ReactNode } from "react";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";

type Crumb = { name: string; path: string };

/** Hero for inner pages: breadcrumb, oversized H1, intro and a visual. */
export function PageHero({
  eyebrow,
  lines,
  intro,
  crumbs,
  visual,
  children,
}: {
  eyebrow: string;
  lines: ReactNode[];
  intro: ReactNode;
  crumbs: Crumb[];
  visual?: ReactNode;
  children?: ReactNode;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pt-[calc(var(--header-h)+3rem)] pb-20 md:pt-[calc(var(--header-h)+5rem)] md:pb-28">
      <BreadcrumbJsonLd items={all} />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_30%,#000,transparent_75%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_40%,rgb(255_31_46/0.14),transparent_70%)]" />
      </div>
      {visual && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -z-10 top-[calc(var(--header-h)+2rem)] right-[-40vw] w-[100vw] opacity-40 sm:right-[-30vw] sm:w-[80vw] lg:top-1/2 lg:right-[-20vw] lg:w-[min(50vw,96vh)] lg:-translate-y-1/2 lg:opacity-100 2xl:right-[-14vw]"
        >
          {visual}
        </div>
      )}
      <div className="container-wide">
        <nav aria-label="Kruimelpad" className="mb-12">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] text-mist uppercase">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.name}
                  </span>
                )}
                {i < all.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[min(100%,70rem)] lg:max-w-[68%]">
          <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
          <RevealLines as="h1" immediate delay={0.1} className="font-display text-mega lg:text-[clamp(2.75rem,5.6vw,9rem)]" lines={lines} />
          <FadeIn className="mt-10 max-w-2xl" delay={0.4}>
            <div className="text-lead text-silver">{intro}</div>
          </FadeIn>
          {children && (
            <FadeIn className="mt-10" delay={0.5}>
              {children}
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
