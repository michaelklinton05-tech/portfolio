"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import { useIntroDone } from "@/lib/intro";
import { PillButton, AnchorLink } from "../ui/Buttons";
import { Marquee } from "../ui/Primitives";

const HeroScene = dynamic(() => import("../HeroScene"), { ssr: false });
const EASE = [0.16, 1, 0.3, 1] as const;

function Letters({ word, ready, delay, className }: { word: string; ready: boolean; delay: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className ?? ""}`} aria-hidden>
      {word.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%", rotate: 8 }}
          animate={ready ? { y: "0%", rotate: 0 } : undefined}
          transition={{ duration: 1.3, ease: EASE, delay: delay + i * 0.06 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yName = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const yName2 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const fadeIn = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, ease: EASE, delay: d },
  });

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-label="Introduction">
      {/* Layered background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <motion.div style={reduce ? undefined : { y: orbY }} className="absolute inset-0">
          <div className="absolute -left-40 top-1/4 h-[38rem] w-[38rem] rounded-full bg-volt/30 blur-[140px]" />
          <div className="absolute -right-32 top-0 h-[32rem] w-[32rem] rounded-full bg-violet/30 blur-[140px]" />
          <div className="absolute bottom-[-10rem] right-1/4 h-[26rem] w-[26rem] rounded-full bg-ember/20 blur-[140px]" />
        </motion.div>
        <motion.div
          className="absolute inset-0 md:left-[18%]"
          style={reduce ? undefined : { scale: sceneScale, opacity: fade }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 2, delay: 0.3 }}
        >
          {reduce ? (
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-2xl" style={{ background: "var(--grad)" }} />
          ) : (
            <div className="absolute inset-0 max-md:translate-y-[-8%] max-md:opacity-45"><HeroScene /></div>
          )}
        </motion.div>
      </div>

      {/* Floating glass objects */}
      <motion.div {...fadeIn(1.2)} aria-hidden className="pointer-events-none absolute left-[8%] top-[22%] hidden md:block">
        <div className="float-a glass h-20 w-20 rounded-2xl" style={{ transform: "rotate(-12deg)" }}>
          <div className="m-3 h-3 w-3 rounded-full bg-ember shadow-[0_0_24px_#ff6a2b]" />
        </div>
      </motion.div>
      <motion.div {...fadeIn(1.4)} aria-hidden className="pointer-events-none absolute right-[7%] top-[27%] hidden lg:block">
        <div className="float-b glass rounded-2xl px-4 py-3">
          <p className="label text-[0.6rem] text-mute">Now building</p>
          <p className="font-display text-sm font-bold">WebGL × AI interfaces</p>
        </div>
      </motion.div>
      <motion.div {...fadeIn(1.5)} aria-hidden className="pointer-events-none absolute right-[30%] top-[18%] hidden lg:block">
        <div className="float-b h-6 w-6 rotate-45 border border-acid/70" />
      </motion.div>

      {/* Top meta row */}
      <div className="relative mx-auto mt-28 flex w-full max-w-[1600px] items-start justify-between px-5 sm:mt-32 sm:px-10">
        <motion.p {...fadeIn(0.2)} className="label max-w-[16rem] text-mute">
          <span className="text-acid">●</span> {site.role}
        </motion.p>
        <motion.p {...fadeIn(0.3)} className="label hidden text-right text-mute sm:block">
          Portfolio
          <br />© {site.year}
        </motion.p>
      </div>

      {/* Name */}
      <h1 className="relative mx-auto mt-auto w-full max-w-[1600px] px-5 sm:px-10">
        <span className="sr-only">
          {site.firstName} {site.lastName} — {site.role}
        </span>
        <motion.span style={reduce ? undefined : { y: yName }} className="block font-display text-[clamp(2.4rem,11.6vw,12.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]">
          <Letters word={site.firstName} ready={ready} delay={0.1} />
          <motion.sup {...fadeIn(1)} aria-hidden className="label ml-3 hidden align-top text-[0.7rem] tracking-[0.2em] text-acid sm:inline sm:text-sm">
            (Frontend Dev)
          </motion.sup>
        </motion.span>
        <motion.span style={reduce ? undefined : { y: yName2 }} className="block text-right font-display text-[clamp(2.4rem,11.6vw,12.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]">
          <Letters word={site.lastName} ready={ready} delay={0.3} className="text-outline" />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
            className="text-gradient inline-block"
          >
            .
          </motion.span>
        </motion.span>
      </h1>

      {/* Bottom row */}
      <div className="relative mx-auto mb-8 mt-8 grid w-full max-w-[1600px] gap-8 px-5 sm:px-10 md:grid-cols-[1.1fr_auto_auto] md:items-end">
        <motion.p {...fadeIn(0.9)} className="max-w-md text-lg leading-relaxed text-bone/80 sm:text-xl">
          {site.tagline}
        </motion.p>
        <motion.div {...fadeIn(1.05)} className="flex flex-wrap gap-3">
          <PillButton href="#work">Explore my work</PillButton>
          <PillButton href="#contact" variant="ghost">
            Let&apos;s connect
          </PillButton>
        </motion.div>
        {/* Scroll indicator */}
        <motion.div {...fadeIn(1.2)} className="hidden justify-self-end md:block">
          <AnchorLink href="#about" aria-label="Scroll to about section" className="relative grid h-28 w-28 place-items-center" data-cursor="Scroll">
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-bone/70" style={{ fontSize: 9.5, letterSpacing: 3.2, fontFamily: "var(--font-jet)" }}>
                <textPath href="#circ">SCROLL TO EXPLORE • SCROLL TO EXPLORE •</textPath>
              </text>
            </svg>
            <span className="relative flex h-10 w-6 justify-center rounded-full border border-bone/50 pt-2">
              <motion.span
                className="h-2 w-1 rounded-full bg-acid"
                animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </AnchorLink>
        </motion.div>
      </div>

      <motion.div {...fadeIn(1.3)} className="relative border-y border-white/10 bg-ink/40 py-4 backdrop-blur-sm">
        <Marquee
          duration={40}
          items={["Creative Development", "WebGL", "Motion Design", "Design Systems", "AI Interfaces", "Art Direction"].map((t) => (
            <span key={t} className="mx-8 flex items-center gap-8 font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
              {t} <span className="text-gradient">✦</span>
            </span>
          ))}
        />
      </motion.div>
    </section>
  );
}
