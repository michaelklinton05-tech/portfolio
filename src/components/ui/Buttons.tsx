"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode, MouseEvent } from "react";
import { Magnetic } from "./Primitives";
import { scrollToTarget } from "@/lib/scroll";

/** Link that smooth-scrolls to an in-page anchor on the home page, or routes home first elsewhere. */
export function AnchorLink({
  href,
  children,
  className = "",
  onNavigate,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  "data-cursor"?: string;
  "aria-label"?: string;
}) {
  const pathname = usePathname();
  const isHash = href.startsWith("#");
  const onClick = (e: MouseEvent) => {
    onNavigate?.();
    if (isHash && pathname === "/") {
      e.preventDefault();
      // Wait a frame so a closing menu can release the scroll lock first.
      requestAnimationFrame(() => {
        document.body.style.overflow = "";
        scrollToTarget(href);
      });
      history.replaceState(null, "", href);
    }
  };
  return (
    <Link href={isHash ? `/${href}` : href} onClick={onClick} className={className} scroll={!isHash} {...rest}>
      {children}
    </Link>
  );
}

/** Pill button with a liquid fill on hover, wrapped in a magnetic field. */
export function PillButton({
  href,
  children,
  variant = "solid",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 label text-[0.78rem] font-semibold transition-colors duration-500";
  const styles =
    variant === "solid"
      ? "bg-bone text-ink"
      : "border border-white/20 text-bone hover:text-ink backdrop-blur-md";
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 ${
          variant === "solid" ? "" : "bg-bone"
        }`}
        style={variant === "solid" ? { background: "var(--grad)" } : undefined}
      />
      <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-current">
        {children}
        <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45">
          →
        </span>
      </span>
    </>
  );
  return (
    <Magnetic>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles} ${className}`}>
          {inner}
        </a>
      ) : (
        <AnchorLink href={href} className={`${base} ${styles} ${variant === "solid" ? "hover:text-white" : ""} ${className}`}>
          {inner}
        </AnchorLink>
      )}
    </Magnetic>
  );
}
