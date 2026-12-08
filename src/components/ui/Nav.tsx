"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nav, site } from "@/data/site";
import { AnchorLink } from "./Buttons";
import { Magnetic } from "./Primitives";
import { getLenis } from "@/lib/scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 300 && !open);
    setScrolled(v > 40);
  });

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between rounded-full px-4 py-3 transition-[background-color,border-color,backdrop-filter] duration-700 sm:px-6 ${
            scrolled ? "glass" : "border border-transparent"
          }`}
        >
          <AnchorLink href="#top" className="group flex items-center gap-3" aria-label={`${site.firstName} ${site.lastName} — home`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-full font-display text-sm font-extrabold text-ink" style={{ background: "var(--grad)" }}>
              {site.firstName[0]}
              {site.lastName[0]}
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight sm:block">
              {site.firstName} {site.lastName}
              <span className="text-gradient">.</span>
            </span>
          </AnchorLink>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <AnchorLink
                key={item.href}
                href={item.href}
                className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-bone/75 transition-colors hover:text-bone"
              >
                <span className="relative inline-flex flex-col overflow-hidden">
                  <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">{item.label}</span>
                  <span aria-hidden className="absolute top-full text-acid transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                </span>
              </AnchorLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {site.available && (
              <span className="label hidden items-center gap-2 text-[0.65rem] text-bone/70 md:flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                </span>
                Available
              </span>
            )}
            <Magnetic>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="menu-overlay"
                className="label flex items-center gap-3 rounded-full bg-bone px-5 py-2.5 text-[0.7rem] font-semibold text-ink"
              >
                {open ? "Close" : "Menu"}
                <span className="relative block h-2.5 w-4" aria-hidden>
                  <span className={`absolute left-0 h-[1.5px] w-full bg-ink transition-[top,rotate] duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-[1.5px] w-full bg-ink transition-[top,bottom,rotate] duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[75] overflow-y-auto bg-ink-2"
            initial={{ clipPath: "circle(0% at 95% 5%)" }}
            animate={{ clipPath: "circle(150% at 95% 5%)" }}
            exit={{ clipPath: "circle(0% at 95% 5%)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full opacity-40 blur-[120px]" style={{ background: "var(--grad)" }} />
            <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
            <div className="relative mx-auto flex min-h-full max-w-[1600px] flex-col justify-between gap-12 px-6 pb-10 pt-32 sm:px-12">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-white/10">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                    >
                      <AnchorLink
                        href={item.href}
                        onNavigate={() => setOpen(false)}
                        className="group flex items-baseline gap-4 py-3 font-display text-[clamp(1.9rem,8vw,6.5rem)] sm:gap-6 font-extrabold uppercase leading-none tracking-tight"
                      >
                        <span className="label text-acid">{item.n}</span>
                        <span className="transition-[translate] duration-500 group-hover:translate-x-4 group-hover:text-gradient">{item.label}</span>
                      </AnchorLink>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.6 } }}
                exit={{ opacity: 0 }}
              >
                <div className="flex flex-col gap-2">
                  <a href={`mailto:${site.email}`} className="font-display text-2xl font-bold hover:text-acid">
                    {site.email}
                  </a>
                  <a href={`tel:${site.phone.tel}`} className="font-display text-lg font-semibold text-bone/70 hover:text-acid">
                    {site.phone.display}
                  </a>
                  <a href={site.whatsapp.href} target="_blank" rel="noreferrer" className="label text-bone/60 hover:text-acid">
                    WhatsApp {site.whatsapp.display} ↗
                  </a>
                </div>
                <div className="flex flex-wrap gap-5">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label text-bone/70 hover:text-acid">
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
