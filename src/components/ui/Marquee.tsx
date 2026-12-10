import { cn } from "@/lib/cn";

/** Infinite CSS marquee (pauses for reduced motion via global CSS). */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="font-display-narrow px-8 text-[clamp(1.4rem,2.6vw,3rem)] leading-none whitespace-nowrap text-white/85">
            {item}
          </span>
          <span className="h-2 w-2 rotate-45 bg-red" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div className="flex w-max animate-[marquee_38s_linear_infinite]">
        {row(false)}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}
