import { cn } from "@/lib/cn";

/**
 * Autobalans brand mark: a wheel with a level "balance" axis and a red
 * calibration notch at twelve o'clock — precision in motion.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("shrink-0", className)} aria-hidden="true" fill="none">
      <circle cx="20" cy="20" r="16.5" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="20" r="9.5" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      <path d="M5 20h30" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
      <path d="M17 0.5h6l-3 7z" fill="var(--color-red)" />
    </svg>
  );
}

export function Logo({
  className,
  showMark = true,
  showTagline = true,
}: {
  className?: string;
  showMark?: boolean;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-white", className)}>
      {showMark && <LogoMark className="h-9 w-9 max-[374px]:h-8 max-[374px]:w-8" />}
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.3rem] tracking-[0.04em] max-[374px]:text-[1.1rem]">
          Auto<span className="text-red">balans</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[0.5rem] tracking-[0.42em] whitespace-nowrap text-mist uppercase md:text-[0.55rem]">
            Precisie in beweging
          </span>
        )}
      </span>
    </span>
  );
}
