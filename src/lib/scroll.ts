import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Scroll to an in-page target, using Lenis when it is running. */
export function scrollToTarget(target: string | number) {
  if (lenis) {
    // The menu pauses Lenis while open; make sure it runs before scrolling.
    lenis.start();
    lenis.scrollTo(target, { duration: 1.6, offset: 0, force: true });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
