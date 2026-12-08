"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects, type Project } from "@/data/site";
import ProjectPreview from "../previews/ProjectPreview";
import { SectionLabel, SplitReveal, Reveal, ClipReveal, Tilt, Parallax } from "../ui/Primitives";

function Meta({ p, n, align = "left" }: { p: Project; n: number; align?: "left" | "right" }) {
  return (
    <div className={`@container ${align === "right" ? "lg:text-right" : ""}`}>
      <p className="label flex items-center gap-3 text-mute" style={{ justifyContent: align === "right" ? "flex-end" : undefined }}>
        <span style={{ color: p.colors[0] }}>({String(n).padStart(2, "0")})</span> {p.kicker} · {p.year}
      </p>
      <h3 className="mt-4 font-display text-[clamp(1.6rem,9cqw,5.6rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
        {p.title}
        <span className="inline-block origin-bottom transition-transform duration-700 group-hover:-translate-y-[0.18em] group-hover:scale-125" style={{ color: p.colors[0] }}>
          .
        </span>
      </h3>
      <p className={`mt-5 max-w-md text-lg leading-relaxed text-bone/65 ${align === "right" ? "lg:ml-auto" : ""}`}>{p.summary}</p>
      <ul className={`mt-6 flex flex-wrap gap-2 ${align === "right" ? "lg:justify-end" : ""}`} aria-label="Technologies">
        {p.stack.slice(0, 4).map((s) => (
          <li key={s} className="label rounded-full border border-white/15 px-3 py-1.5 text-[0.62rem] text-bone/75">
            {s}
          </li>
        ))}
      </ul>
      <span className="label mt-8 inline-flex items-center gap-3 text-bone">
        <span className="relative">
          View case study
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-acid transition-transform duration-500 group-hover:scale-x-100" />
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-[rotate,background-color,border-color,color] duration-500 group-hover:-rotate-45 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
          →
        </span>
      </span>
    </div>
  );
}

function Visual({ p, className = "", aspect = "aspect-[16/10]" }: { p: Project; className?: string; aspect?: string }) {
  return (
    <Tilt max={4} className={`rounded-[28px] ${className}`}>
      <ClipReveal className={`relative ${aspect} w-full rounded-[28px]`} innerClassName="border border-white/10">
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
          <ProjectPreview project={p} />
        </div>
        {/* Hover sheen */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-[1.2s] group-hover:translate-x-full" />
      </ClipReveal>
    </Tilt>
  );
}

function BigNumber({ n, className = "" }: { n: number; className?: string }) {
  return (
    <Parallax speed={0.35} className={`pointer-events-none absolute z-0 select-none ${className}`}>
      <span aria-hidden className="text-outline font-display text-[clamp(6rem,16vw,15rem)] font-extrabold leading-none">
        {String(n).padStart(2, "0")}
      </span>
    </Parallax>
  );
}

function Feature({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} className="group relative block" data-cursor="View">
      <BigNumber n={1} className="-top-24 right-2 sm:-top-36 sm:right-10" />
      <Visual p={p} aspect="aspect-[4/5] sm:aspect-[21/10]" />
      <div className="relative z-20 -mt-10 px-4 sm:-mt-20 sm:px-12">
        <div className="glass max-w-3xl rounded-[28px] p-7 sm:p-10">
          <Meta p={p} n={1} />
        </div>
      </div>
    </Link>
  );
}

function Split({ p, n, flip }: { p: Project; n: number; flip?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="group relative grid items-center gap-10 lg:grid-cols-12" data-cursor="View">
      <div className={`relative lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
        <BigNumber n={n} className={flip ? "-top-16 -right-4" : "-left-6 -top-16"} />
        <Visual p={p} />
      </div>
      <div className={`lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
        <Reveal>
          <Meta p={p} n={n} align={flip ? "right" : "left"} />
        </Reveal>
      </div>
    </Link>
  );
}

function Overlap({ p, n }: { p: Project; n: number }) {
  return (
    <Link href={`/work/${p.slug}`} className="group relative block" data-cursor="View">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="relative lg:col-span-8 lg:col-start-3">
          <BigNumber n={n} className="-left-4 -top-20 lg:-left-40" />
          <Visual p={p} aspect="aspect-[16/9]" />
          <Parallax speed={-0.25} className="absolute -bottom-16 -right-4 hidden w-[38%] lg:block">
            <div className="rotate-3 overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-transform duration-700 group-hover:rotate-0">
              <div className="relative aspect-[4/3]">
                <ProjectPreview project={p} view="detail" />
              </div>
            </div>
          </Parallax>
        </div>
        <div className="lg:col-span-6 lg:col-start-2 lg:-mt-10">
          <Reveal>
            <Meta p={p} n={n} />
          </Reveal>
        </div>
      </div>
    </Link>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);
  const [first, ...rest] = projects;

  return (
    <section id="work" className="relative py-32 sm:py-44" aria-labelledby="work-title">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[60rem] bg-[radial-gradient(ellipse_at_top,rgba(155,92,255,0.15),transparent_60%)] [mask-image:linear-gradient(to_bottom,transparent,black_30%)]" />
      <div ref={ref} className="relative overflow-hidden">
        <motion.p
          aria-hidden
          style={reduce ? undefined : { x }}
          className="whitespace-nowrap font-display text-[clamp(5rem,17vw,17rem)] font-extrabold uppercase leading-none tracking-tighter text-white/[0.04]"
        >
          Selected work — Selected work
        </motion.p>
      </div>
      <div className="mx-auto -mt-[6vw] max-w-[1600px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel n="03" text="Selected work" />
            <h2 id="work-title" className="mt-8 font-display text-[clamp(2rem,7vw,7rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
              <SplitReveal text="Projects I'm" /> <SplitReveal text="proud of" wordClassName="text-gradient" delay={0.15} />
            </h2>
          </div>
          <Reveal className="lg:col-span-4">
            <p className="text-lg text-bone/65">
              From an ed-tech platform to a luxury personal brand: real projects, built end to end. Click any project for the full story.
            </p>
          </Reveal>
        </div>

        <div className="mt-32 space-y-40 sm:space-y-56">
          <Feature p={first} />
          {/* Later projects alternate between the overlap and mirrored split layouts. */}
          {rest.map((p, i) => (i % 2 === 0 ? <Overlap key={p.slug} p={p} n={i + 2} /> : <Split key={p.slug} p={p} n={i + 2} flip />))}
        </div>
      </div>
    </section>
  );
}
