import { cn } from "@/lib/cn";
import { MARK_PATH, MARK_TRANSFORM, MARK_VIEWBOX, WORD_PATH, WORD_VIEWBOX } from "./logo-paths";

/** Autobalans brand mark: the star-spoke wheel with alignment crosshair. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={cn("shrink-0", className)} aria-hidden="true" fill="currentColor">
      <g transform={MARK_TRANSFORM}>
        <path d={MARK_PATH} />
      </g>
    </svg>
  );
}

/** "AUTOBALANS" wordmark (Montserrat Bold outlines). Size it by height. */
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={WORD_VIEWBOX} className={cn("w-auto shrink-0", className)} aria-hidden="true" fill="currentColor">
      <path d={WORD_PATH} />
    </svg>
  );
}

export function Logo({
  className,
  showMark = true,
  mark,
}: {
  className?: string;
  showMark?: boolean;
  /** Replaces the static brand mark (e.g. with the spinning wheel in the header). */
  mark?: React.ReactNode;
}) {
  const wordmark = showMark ? (
    <LogoWordmark className="h-[15px] max-[374px]:h-[13px]" />
  ) : (
    <span className="relative inline-flex pr-3">
      <LogoWordmark className="h-[18px] max-[374px]:h-[15px]" />
      <span aria-hidden="true" className="absolute -top-1.5 right-0 font-sans text-[0.6rem] leading-none font-semibold">
        ©
      </span>
    </span>
  );
  return (
    <span className={cn("inline-flex items-center gap-3 max-[374px]:gap-2.5", className ?? "text-white")}>
      {showMark && (mark ?? <LogoMark className="h-11 w-11 max-[374px]:h-10 max-[374px]:w-10" />)}
      {wordmark}
      <span className="sr-only">Autobalans</span>
    </span>
  );
}
