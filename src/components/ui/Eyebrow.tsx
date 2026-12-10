import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small technical label shown above headlines: "01 / AUTOBANDEN" */
export function Eyebrow({
  index,
  children,
  className,
  tone = "light",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", tone === "light" ? "text-mist" : "text-ink/60", className)}>
      <span className="h-px w-8 bg-red" aria-hidden="true" />
      {index && <span className={tone === "light" ? "text-red" : "text-red-deep"}>{index}</span>}
      {index && <span aria-hidden="true">/</span>}
      <span>{children}</span>
    </p>
  );
}
