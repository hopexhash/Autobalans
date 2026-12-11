"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

// Client-only flag: becomes true after the first page has mounted.
let hasMounted = false;

/**
 * Short fade between pages on client-side navigation. Skipped on the initial
 * load (the opening screen covers that) so the first paint is instant.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
