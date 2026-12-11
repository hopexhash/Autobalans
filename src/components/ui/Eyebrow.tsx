import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small technical label shown above headlines: "01 / AUTOBANDEN" */
export function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", "text-mist", className)}>
      <span className="h-px w-8 bg-red" aria-hidden="true" />
      {index && <span className={"text-red"}>{index}</span>}
      {index && <span aria-hidden="true">/</span>}
      <span>{children}</span>
    </p>
  );
}
