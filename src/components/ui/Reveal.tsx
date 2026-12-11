import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Scroll reveals in plain HTML + CSS. Elements carry `data-reveal`; one small
 * script (see RevealScript) marks them `data-in` when they scroll into view,
 * and the CSS in globals.css animates them. No React state or animation
 * library is involved, so these render on the server and add nothing to
 * hydration.
 */

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div" | "li";

/**
 * Masked line-by-line text reveal. Pass each visual line as an array item;
 * lines wrap naturally on small screens.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  immediate = false,
  id,
}: {
  id?: string;
  lines: ReactNode[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** Animate on page load instead of when scrolled into view */
  immediate?: boolean;
}) {
  return (
    <Tag id={id} className={className} {...(immediate ? {} : { "data-reveal": "lines" })}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.08em] block overflow-x-visible overflow-y-clip pb-[0.08em]">
          <span
            className={cn(
              "block",
              immediate ? "animate-[line-up_1.1s_var(--ease-out-expo)_both]" : "reveal-line",
              lineClassName,
            )}
            style={
              immediate
                ? { animationDelay: `${delay + i * 0.09}s` }
                : ({ "--reveal-delay": `${delay + i * 0.09}s` } as CSSProperties)
            }
          >
            {line}{" "}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade + rise when the element enters the viewport. */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.9,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: Tag;
}) {
  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}s`,
    "--reveal-duration": `${duration}s`,
  } as CSSProperties;
  return (
    <Tag data-reveal="fade" className={className} style={style}>
      {children}
    </Tag>
  );
}
