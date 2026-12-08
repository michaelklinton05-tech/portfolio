"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/data/site";
import ProjectPreview from "./previews/ProjectPreview";
import { PillButton } from "./ui/Buttons";
import { SplitReveal, Reveal, ClipReveal, Tilt, Parallax, Magnetic } from "./ui/Primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Largest size (capped at `maxCqw` / `maxRem`) at which the title's longest word still fits its container. */
function fitTitle(title: string, maxCqw: number, maxRem: number) {
  const longest = Math.max(...title.split(" ").map((w) => w.length)) + 1; // +1 for the trailing dot
  const fit = Math.min(maxCqw, 90 / longest).toFixed(2);
  return `clamp(1.6rem, ${fit}cqw, ${maxRem}rem)`;
}

export default function CaseStudy({ project: p, index, next }: { project: Project; index: number; next: Project }) {
  const hero = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const radius = useTransform(scrollYProgress, [0, 1], [28, 80]);

  return (
    <article className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] opacity-40" style={{ background: `radial-gradient(ellipse at 30% 0%, ${p.colors[0]}55, transparent 60%), radial-gradient(ellipse at 80% 10%, ${p.colors[1]}44, transparent 55%)` }} />

      <header className="@container relative mx-auto max-w-[1600px] px-5 pt-36 sm:px-10 sm:pt-44">
        <Magnetic>
          <Link href="/#work" className="label inline-flex items-center gap-3 rounded-full border border-white/20 px-4 py-2 text-[0.65rem] transition-colors hover:border-acid hover:text-acid">
            ← All work
          </Link>
        </Magnetic>
        <p className="label mt-12 flex items-center gap-3 text-mute">
          <span style={{ color: p.colors[0] }}>Case study {String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-10 bg-white/20" />
          {p.kicker}
        </p>
        <h1 className="mt-6 font-display font-extrabold uppercase leading-[0.8] tracking-[-0.05em]" style={{ fontSize: fitTitle(p.title, 20, 18) }}>
          <SplitReveal text={p.title} stagger={0.1} delay={0.4} />
          <span style={{ color: p.colors[0] }}>.</span>
        </h1>
        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          <Reveal className="md:col-span-6" delay={0.5}>
            <p className="text-xl leading-relaxed text-bone/80 sm:text-2xl">{p.description}</p>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8" delay={0.6}>
            {[
              ["Role", p.role],
              ["Client", p.client],
              ["Year", p.year],
              ["Stack", p.stack.slice(0, 3).join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="label text-[0.62rem] text-mute">{k}</p>
                <p className="mt-2 font-display text-lg font-semibold">{v}</p>
              </div>
            ))}
            {(p.live || p.source) && (
              <div className="col-span-2 flex flex-wrap gap-3 pt-2">
                {p.live && (
                  <PillButton href={p.live} external>
                    Live site
                  </PillButton>
                )}
                {p.source && (
                  <PillButton href={p.source} external variant="ghost">
                    Source code
                  </PillButton>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </header>

      <div ref={hero} className="mx-auto mt-20 max-w-[1700px] px-3 sm:px-6">
        <motion.div
          className="relative aspect-[4/5] overflow-hidden border border-white/10 sm:aspect-[16/9]"
          style={reduce ? { borderRadius: 28 } : { borderRadius: radius }}
          initial={{ clipPath: "inset(12% 12% 12% 12%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
        >
          <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
            <ProjectPreview project={p} />
          </motion.div>
        </motion.div>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 py-32 sm:px-10" aria-label="Challenge and solution">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          {[
            ["01", "The challenge", p.challenge],
            ["02", "The solution", p.solution],
          ].map(([n, t, body], i) => (
            <Reveal key={t} delay={i * 0.1} className={`min-w-0 ${i ? "md:mt-32" : ""}`}>
              <p className="label" style={{ color: p.colors[0] }}>
                {n}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.5rem,8.2vw,3.6rem)] font-extrabold uppercase leading-none md:text-[clamp(1.5rem,3.6vw,3.6rem)]">{t}</h2>
              <p className="mt-6 text-lg leading-relaxed text-bone/70">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-6 px-5 sm:px-10 md:grid-cols-12" aria-label="Gallery">
        <ClipReveal className="relative aspect-square rounded-[28px] md:col-span-5" innerClassName="border border-white/10">
          <ProjectPreview project={p} view="detail" />
        </ClipReveal>
        <div className="md:col-span-7 md:mt-32">
          <Tilt max={4} className="rounded-[28px]">
            <ClipReveal className="relative aspect-[4/3] rounded-[28px]" innerClassName="border border-white/10" delay={0.1}>
              <div className="absolute inset-0 origin-top-left scale-[1.6]">
                <ProjectPreview project={p} />
              </div>
            </ClipReveal>
          </Tilt>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-32 sm:px-10" aria-labelledby="results">
        {p.results?.length ? (
          <>
        <h2 id="results" className="label text-mute">
          <span className="text-acid">✦</span> Results
        </h2>
        <dl className="mb-16 mt-10 grid border-t border-white/10 sm:grid-cols-3">
          {p.results.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.1} className="border-b border-white/10 py-10 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
              <dd className="font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none" style={{ color: i === 1 ? p.colors[0] : undefined }}>
                {r.value}
              </dd>
              <dt className="label mt-4 text-mute">{r.label}</dt>
            </Reveal>
          ))}
        </dl>
          </>
        ) : null}
        <Reveal>
          <p id={p.results?.length ? undefined : "results"} className="label text-[0.65rem] text-mute">Built with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-sm text-bone/80">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden border-t border-white/10 py-24 sm:py-36" data-cursor="Next">
        <div aria-hidden className="absolute inset-0 translate-y-full transition-transform duration-[1s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" style={{ background: `linear-gradient(120deg, ${next.colors[0]}, ${next.colors[1]})` }} />
        <div className="@container relative mx-auto max-w-[1600px] px-5 sm:px-10">
          <p className="label text-mute transition-colors group-hover:text-ink">Next project →</p>
          <Parallax speed={0.1}>
            <p className="mt-6 font-display font-extrabold uppercase leading-[0.8] tracking-tight transition-colors duration-700 group-hover:text-ink" style={{ fontSize: fitTitle(next.title, 15, 14) }}>
              {next.title}
            </p>
          </Parallax>
          <p className="mt-4 text-lg text-bone/60 transition-colors group-hover:text-ink/80">{next.kicker}</p>
          {/* A glimpse of the next project rises in on hover (pointer devices only). */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 right-10 hidden aspect-[16/10] w-[18%] translate-y-10 rotate-3 overflow-hidden rounded-2xl border border-black/10 opacity-0 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] transition-[opacity,translate,rotate] duration-700 group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 lg:block"
          >
            <ProjectPreview project={next} />
          </div>
        </div>
      </Link>
    </article>
  );
}
