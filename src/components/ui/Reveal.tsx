"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
  li: motion.li,
} as const;

type Tag = keyof typeof tags;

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
  /** Animate on mount instead of when scrolled into view */
  immediate?: boolean;
}) {
  const parent: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: delay } },
  };
  const child: Variants = {
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
  };
  if (immediate) {
    // Above-the-fold headlines animate with pure CSS so they start on first
    // paint, before hydration (better LCP).
    const Plain = Tag;
    return (
      <Plain id={id} className={className}>
        {lines.map((line, i) => (
          <span key={i} className="-mb-[0.08em] block overflow-x-visible overflow-y-clip pb-[0.08em]">
            <span
              className={cn("block animate-[line-up_1.1s_var(--ease-out-expo)_both]", lineClassName)}
              style={{ animationDelay: `${delay + i * 0.09}s` }}
            >
              {line}{" "}
            </span>
          </span>
        ))}
      </Plain>
    );
  }

  const MotionTag = tags[Tag] as typeof motion.div;
  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <MotionTag id={id} className={className} variants={parent} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.08em] block overflow-x-visible overflow-y-clip pb-[0.08em]">
          <motion.span className={cn("block will-change-transform", lineClassName)} variants={child}>
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </MotionTag>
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
  const MotionTag = tags[Tag] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/** Image/visual mask wipe from bottom to top. */
export function MaskReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}
