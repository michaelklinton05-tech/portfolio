"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { prefersReducedMotion, scrollToTarget, setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Reset scroll position on route change and recompute triggers.
  // Reset scroll on route change, or jump to the #section in the URL
  // (e.g. "All work" on a case study links to /#work).
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) window.scrollTo(0, 0);
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && document.querySelector(hash)) scrollToTarget(hash);
    }, 600);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}
