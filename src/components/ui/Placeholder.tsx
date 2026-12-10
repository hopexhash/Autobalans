import { cn } from "@/lib/cn";

/**
 * Clearly marked placeholder for business information that has not yet been
 * provided. Fill in `src/content/site.ts` to replace it.
 */
export function Placeholder({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-dashed border-red/60 px-2 py-0.5 font-mono text-[0.72rem] tracking-[0.08em] text-[#ff6b74]",
        className,
      )}
      title="Nog in te vullen in src/content/site.ts"
    >
      <span aria-hidden="true">◌</span>
      {children}
    </span>
  );
}
