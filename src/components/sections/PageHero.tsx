import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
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
  image,
  imagePosition = "50% 50%",
  children,
}: {
  eyebrow: string;
  lines: ReactNode[];
  intro: ReactNode;
  crumbs: Crumb[];
  visual?: ReactNode;
  /** Decorative background photo; replaces `visual` when given. */
  image?: StaticImageData;
  /** CSS object-position for the photo crop. */
  imagePosition?: string;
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
      {image && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 lg:left-auto lg:w-[52%] lg:[mask-image:linear-gradient(90deg,transparent,#000_35%)]">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              quality={90}
              placeholder="blur"
              className="animate-[hero-zoom_2.4s_var(--ease-out-expo)_both] object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
          <div className="absolute inset-0 max-lg:bg-ink/65 lg:bg-[linear-gradient(90deg,var(--color-ink)_44%,rgb(255_255_255/0.7)_60%,rgb(255_255_255/0.2)_85%,rgb(255_255_255/0.1))]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
        </div>
      )}
      {visual && !image && (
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
