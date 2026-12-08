"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { nav, site } from "@/data/site";
import { AnchorLink } from "../ui/Buttons";
import { Magnetic, Marquee } from "../ui/Primitives";
import { scrollToTarget } from "@/lib/scroll";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: site.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || "--:--:--"}</span>;
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-40%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 bg-ink-2">
      <div className="border-b border-white/10 py-6">
        <Marquee
          duration={25}
          items={Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 font-display text-3xl font-extrabold uppercase sm:text-5xl">
              Available for new projects <span className="text-gradient">✦</span>
              <span className="text-outline">Let&apos;s talk</span> <span className="text-gradient">✦</span>
            </span>
          ))}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 pt-20 sm:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold leading-tight">
              Designed & built with obsessive care by {site.callName}.
            </p>
            <p className="label mt-6 text-mute">
              {site.location} · <Clock /> {site.timezone}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="label text-[0.65rem] text-mute">Navigate</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <AnchorLink href={n.href} className="font-display text-lg text-bone/80 transition-colors hover:text-acid">
                    {n.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label text-[0.65rem] text-mute">Socials</p>
            <ul className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="font-display text-lg text-bone/80 transition-colors hover:text-acid">
                    {s.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <a href={site.whatsapp.href} target="_blank" rel="noreferrer" className="font-display text-lg text-bone/80 transition-colors hover:text-acid">
                  WhatsApp ↗
                </a>
              </li>
            </ul>
            <div className="mt-10">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToTarget(0)}
                  className="label flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-[0.65rem] transition-colors hover:border-acid hover:text-acid"
                >
                  Back to top ↑
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <motion.div style={reduce ? undefined : { y, scale }} className="mt-16 origin-bottom select-none px-3" aria-hidden>
        <p className="text-gradient text-center font-display text-[clamp(2.4rem,12vw,13rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em]">
          <span className="block">{site.firstName}</span>
          <span className="block">{site.lastName}</span>
        </p>
      </motion.div>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-2 border-t border-white/10 px-5 py-6 text-sm text-mute sm:flex-row sm:justify-between sm:px-10">
        <p>
          © {site.year} {site.firstName} {site.lastName}. All rights reserved.
        </p>
        <p>Next.js · GSAP · Framer Motion · Three.js</p>
      </div>
    </footer>
  );
}
