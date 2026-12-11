import type { ReactNode } from "react";
import { Splash } from "@/components/layout/Splash";

// A template re-mounts on every navigation, so the opening screen plays on
// each page load, reload and page change.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <Splash />
      {children}
    </>
  );
}
