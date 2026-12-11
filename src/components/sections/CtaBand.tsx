import { Button } from "@/components/ui/Button";
import { FadeIn, RevealLines } from "@/components/ui/Reveal";
import { Wheel } from "@/components/visuals/Wheel";

export function CtaBand({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  return (
    <section className="theme-dark grain relative isolate overflow-hidden bg-red py-24 md:py-32">
      <div aria-hidden="true" className="absolute -z-10 top-1/2 right-[-25vw] w-[70vw] -translate-y-1/2 opacity-25 mix-blend-multiply md:right-[-12vw] md:w-[46vw]">
        <Wheel caliper={false} />
      </div>
      <div className="container-wide flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-4xl">
          <RevealLines as="h2" className="font-display text-h2 text-white" lines={[title]} />
          <FadeIn className="mt-6 max-w-xl" delay={0.15}>
            <p className="text-lead text-white/85">{text}</p>
          </FadeIn>
        </div>
        <FadeIn delay={0.25}>
          <Button href={href} variant="dark" icon={href.startsWith("tel:") ? "phone" : "arrow"}>
            {button}
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
