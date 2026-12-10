import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export type InfoItem = { title: string; text: ReactNode };

/** Editorial grid of numbered information blocks. */
export function InfoGrid({
  eyebrow,
  lines,
  intro,
  items,
  id,
  tone = "dark",
}: {
  eyebrow: string;
  lines: ReactNode[];
  intro?: ReactNode;
  items: InfoItem[];
  id: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-28 md:py-36", light ? "bg-paper text-ink" : "bg-ink")}>
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-8" tone={light ? "dark" : "light"}>
              {eyebrow}
            </Eyebrow>
            <RevealLines as="h2" id={`${id}-title`} className="font-display text-h2" lines={lines} />
          </div>
          {intro && (
            <FadeIn className="lg:col-span-5">
              <div className={cn("text-lead", light ? "text-ink/70" : "text-silver")}>{intro}</div>
            </FadeIn>
          )}
        </div>
        <ul className={cn("mt-16 grid border-t md:grid-cols-2", items.length % 3 === 0 ? "xl:grid-cols-3" : "xl:grid-cols-4", light ? "border-ink/15" : "border-white/10")}>
          {items.map((item, i) => (
            <FadeIn
              as="li"
              key={item.title}
              delay={(i % 4) * 0.08}
              className={cn("group relative border-b py-10 md:pr-10", light ? "border-ink/15" : "border-white/10")}
            >
              <span className="font-mono text-xs text-red">0{i + 1}</span>
              <h3 className="mt-6 font-display-narrow text-2xl">{item.title}</h3>
              <div className={cn("mt-4 leading-relaxed", light ? "text-ink/70" : "text-silver")}>{item.text}</div>
              <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
