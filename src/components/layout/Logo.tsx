import { cn } from "@/lib/cn";
import { WORD_PATH, WORD_PATH_AUTO, WORD_PATH_BALANS, WORD_VIEWBOX } from "./logo-paths";

/** "AUTOBALANS" wordmark (Montserrat Bold outlines). Size it by height. */
export function LogoWordmark({ className, accent = false }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox={WORD_VIEWBOX} className={cn("w-auto shrink-0", className)} aria-hidden="true" fill="currentColor">
      {accent ? (
        <>
          <path d={WORD_PATH_AUTO} fill="var(--color-logo)" />
          <path d={WORD_PATH_BALANS} />
        </>
      ) : (
        <path d={WORD_PATH} />
      )}
    </svg>
  );
}

/** The Autobalans logo: wordmark with a small copyright symbol. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex pr-3", className ?? "text-white")}>
      <LogoWordmark accent className="h-[18px] max-[374px]:h-[15px] lg:h-[22px] 2xl:h-6" />
      <span aria-hidden="true" className="absolute -top-1.5 right-0 font-sans text-[0.6rem] lg:text-[0.7rem] leading-none font-semibold">
        ©
      </span>
      <span className="sr-only">Autobalans</span>
    </span>
  );
}
