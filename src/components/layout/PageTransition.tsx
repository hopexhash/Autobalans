"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

// Client-only flag: becomes true after the first page has mounted.
let hasMounted = false;

/**
 * Cinematic page transition: a red-edged curtain sweeps away on every
 * client-side navigation. Skipped on the initial load (and during server
 * rendering) so the first paint is instant.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] origin-top bg-graphite"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-x-0 bottom-0 h-1 bg-red" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
