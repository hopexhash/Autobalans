import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Autobalans brand mark: a five-point star wheel inside a tyre, framed by
 * crosshair ticks (alignment).
 */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 48 48" className={cn("shrink-0", className)} aria-hidden="true" fill="currentColor">
      <defs>
        <mask id={`${id}t`}><rect width="48" height="48" fill="#fff"/><path d="M24 0v48M0 24h48" stroke="#000" strokeWidth="1.9"/></mask><mask id={`${id}`}><rect width="48" height="48" fill="#fff"/><circle cx="24.00" cy="19.40" r="0.68" fill="#000"/><circle cx="28.37" cy="22.58" r="0.68" fill="#000"/><circle cx="26.70" cy="27.72" r="0.68" fill="#000"/><circle cx="21.30" cy="27.72" r="0.68" fill="#000"/><circle cx="19.63" cy="22.58" r="0.68" fill="#000"/><circle cx="24" cy="24" r="1.9" fill="#000"/><path d="M24.00 16.80L24.00 11.40M30.85 21.78L35.98 20.11M28.23 29.82L31.41 34.19M19.77 29.82L16.59 34.19M17.15 21.78L12.02 20.11" stroke="#000" strokeWidth="0.5"/></mask>
      </defs>
      <circle cx="24" cy="24" r="17.05" fill="none" stroke="currentColor" strokeWidth="5.3" mask={`url(#${id}t)`}/><circle cx="24" cy="24" r="13.05" fill="none" stroke="currentColor" strokeWidth="1.15"/><g mask={`url(#${id})`}><path d="M22.65 11.50L25.35 11.50L28.11 18.34L35.47 18.85L36.31 21.42L30.66 26.16L32.44 33.32L30.26 34.91L24.00 31.00L17.74 34.91L15.56 33.32L17.34 26.16L11.69 21.42L12.53 18.85L19.89 18.34Z"/><circle cx="24" cy="24" r="6.4"/></g><path d="M24 .2v9.6M24 38.2v9.6M.2 24h9.6M38.2 24h9.6" stroke="currentColor" strokeWidth="0.96"/>
    </svg>
  );
}

export function Logo({
  className,
  showMark = true,
}: {
  className?: string;
  showMark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-white", className)}>
      {showMark && <LogoMark className="h-10 w-10 max-[374px]:h-9 max-[374px]:w-9" />}
      <span className="font-display text-[1.3rem] leading-none tracking-[0.04em] max-[374px]:text-[1.1rem]">
        Autobalans
      </span>
    </span>
  );
}
