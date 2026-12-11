"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { scrollToHash } from "@/components/layout/SmoothScroll";

type Variant = "primary" | "ghost" | "light" | "dark" | "logo";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  /** Disable the magnetic hover effect */
  still?: boolean;
  icon?: "arrow" | "phone" | "none";
  "aria-describedby"?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-red text-on-red before:bg-red-deep",
  ghost: "text-white ring-1 ring-inset ring-white/25 before:bg-white hover:text-ink hover:ring-white",
  light: "bg-white text-ink before:bg-red-deep",
  dark: "bg-ink text-white before:bg-red hover:text-on-red",
  logo: "bg-logo text-snow before:bg-logo-deep shadow-[0_10px_30px_-12px_rgb(232_56_60/0.6)]",
};

function Icon({ name }: { name: ButtonProps["icon"] }) {
  if (name === "none") return null;
  const paths = {
    arrow: "M4 12h15m-6-6 6 6-6 6",
    phone:
      "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  } as const;
  return (
    <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-[150%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d={paths[name ?? "arrow"]} strokeLinecap="square" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute h-4 w-4 -translate-x-[150%] transition-transform duration-500 ease-out-expo group-hover:translate-x-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d={paths[name ?? "arrow"]} strokeLinecap="square" />
      </svg>
    </span>
  );
}

/**
 * Primary call-to-action. Fills with a wipe on hover and is subtly
 * magnetic on devices with a fine pointer.
 */
export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  onClick,
  still,
  icon = "arrow",
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Magnetic pull: a CSS transform with an eased transition (no animation library).
  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (still || e.pointerType !== "mouse" || !el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 12;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  const classes = cn(
    "group relative isolate inline-flex min-h-[52px] items-center justify-center gap-4 overflow-hidden rounded-full px-8 py-4 max-[374px]:gap-3 max-[374px]:px-5",
    "font-mono text-[0.74rem] font-semibold tracking-[0.18em] uppercase max-[374px]:tracking-[0.12em] transition-[color,box-shadow,scale] duration-500 ease-out-expo active:scale-[0.97] active:duration-150",
    "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-out-expo hover:before:scale-y-100",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
  );

  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <Icon name={icon} />
    </>
  );

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("inline-flex transition-transform duration-500 ease-out-expo", className)}
    >
      {href ? (
        href.startsWith("#") ? (
          <a
            href={href}
            className={cn(classes, "w-full")}
            onClick={(e) => {
              if (scrollToHash(href)) e.preventDefault();
              onClick?.();
            }}
            {...rest}
          >
            {content}
          </a>
        ) : href.startsWith("/") ? (
          <Link href={href} className={cn(classes, "w-full")} onClick={onClick} {...rest}>
            {content}
          </Link>
        ) : (
          <a
            href={href}
            className={cn(classes, "w-full")}
            onClick={onClick}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...rest}
          >
            {content}
          </a>
        )
      ) : (
        <button type={type} disabled={disabled} onClick={onClick} className={cn(classes, "w-full")} {...rest}>
          {content}
        </button>
      )}
    </span>
  );
}

/** Understated text link with an animated underline. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 font-mono text-[0.74rem] font-semibold tracking-[0.18em] uppercase",
        className,
      )}
    >
      <span className="relative pb-1">
        {children}
        <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-100 bg-current transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-0" />
        <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-red transition-transform delay-150 duration-500 ease-out-expo group-hover:scale-x-100" />
      </span>
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-red transition-transform duration-500 ease-out-expo group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 12h15m-6-6 6 6-6 6" strokeLinecap="square" />
      </svg>
    </Link>
  );
}
