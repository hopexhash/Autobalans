import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Autobalans brand mark: a five-spoke wheel inside a tyre, framed by
 * crosshair ticks (alignment).
 */
export function LogoMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 48 48" className={cn("shrink-0", className)} aria-hidden="true" fill="currentColor">
      <defs>
        <mask id={`${id}t`}><rect width="48" height="48" fill="#fff"/><path d="M24 0v48M0 24h48" stroke="#000" strokeWidth="3.6"/></mask><mask id={`${id}`}><rect width="48" height="48" fill="#fff"/><circle cx="25.82" cy="21.49" r="0.85" fill="#000"/><circle cx="26.95" cy="24.96" r="0.85" fill="#000"/><circle cx="24.0" cy="27.1" r="0.85" fill="#000"/><circle cx="21.05" cy="24.96" r="0.85" fill="#000"/><circle cx="22.18" cy="21.49" r="0.85" fill="#000"/><circle cx="24" cy="24" r="1.3" fill="#000"/></mask>
      </defs>
      <path d="M23.8 19.4L22.5 19.65L22.17 11.74L23.72 11.6ZM24.2 19.4L25.5 19.65L25.83 11.74L24.28 11.6ZM28.31 22.39L27.67 21.23L35.1 18.47L35.7 19.9ZM28.43 22.77L28.6 24.08L36.23 21.95L35.88 20.44ZM26.86 27.6L27.77 26.64L32.69 32.84L31.51 33.86ZM26.54 27.84L25.34 28.4L29.73 35.0L31.06 34.19ZM21.46 27.84L22.66 28.4L18.27 35.0L16.94 34.19ZM21.14 27.6L20.23 26.64L15.31 32.84L16.49 33.86ZM19.57 22.77L19.4 24.08L11.77 21.95L12.12 20.44ZM19.69 22.39L20.33 21.23L12.9 18.47L12.3 19.9Z"/><circle cx="24" cy="24" r="16.2" fill="none" stroke="currentColor" strokeWidth="4.4" mask={`url(#${id}t)`}/><circle cx="24" cy="24" r="12.7" fill="none" stroke="currentColor" strokeWidth="1.3"/><circle cx="24" cy="24" r="5.4" mask={`url(#${id})`}/><path d="M24 1v9.6M24 37.4v9.6M1 24h9.6M37.4 24h9.6" stroke="currentColor" strokeWidth="2"/>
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
