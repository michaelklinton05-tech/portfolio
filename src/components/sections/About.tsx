"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site, stats, journey } from "@/data/site";
import { SectionLabel, SplitReveal, Reveal, ClipReveal, Counter, Parallax, Tilt } from "../ui/Primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const highlights = [
  { k: "Currently", v: "Exploring GPU particle systems" },
  { k: "Off-screen", v: "Synths, film photography, bouldering" },
  { k: "Philosophy", v: "Motion should explain, never decorate" },
];

function Portrait() {
  return (
    <Tilt className="group/portrait aspect-[4/5] w-full rounded-[28px]" max={8}>
      <ClipReveal className="relative h-full w-full rounded-[28px]">
        <Image
          src="/portrait.jpg"
          alt={`${site.firstName} ${site.lastName} sitting on a hand-painted vintage car`}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_35%] transition-transform duration-[1.4s] group-hover/portrait:scale-[1.04]"
          priority={false}
        />
        {/* Brand-tinted grade + bottom fade so the caption stays legible */}
        <div aria-hidden className="absolute inset-0 mix-blend-soft-light" style={{ background: "linear-gradient(160deg, #4d6bff 0%, transparent 45%, #ff6a2b 100%)" }} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
          <div>
            <p className="label text-[0.62rem] text-bone/70">Portrait</p>
            <p className="font-display text-2xl font-extrabold">
              {site.firstName} {site.lastName}
            </p>
          </div>
          <span className="label rounded-full bg-acid px-3 py-1 text-[0.6rem] font-bold text-ink">Est. 2023</span>
        </div>
      </ClipReveal>
    </Tilt>
  );
}

export default function About() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(line.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        gsap.utils.toArray<HTMLElement>(".journey-card").forEach((card) => {
          gsap.from(card, {
            y: 80,
            opacity: 0,
            rotate: 3,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 90%", end: "left 60%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: wrap }
  );

  return (
    <section id="about" className="relative overflow-hidden pt-32 sm:pt-44" aria-labelledby="about-title">
      <div aria-hidden className="absolute right-[-12rem] top-40 h-[30rem] w-[30rem] rounded-full bg-violet/20 blur-[130px]" />
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <SectionLabel n="01" text="About me" />

        <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="font-display text-[clamp(2.2rem,5.2vw,5rem)] font-bold leading-[1.02] tracking-tight">
              <SplitReveal text="I turn ambitious ideas into" />{" "}
              <SplitReveal text="living, breathing" wordClassName="text-gradient italic" delay={0.25} />{" "}
              <SplitReveal text="digital experiences." delay={0.4} />
            </h2>
            <div className="mt-12 grid gap-8 text-lg leading-relaxed text-bone/70 sm:grid-cols-2">
              <Reveal>
                <p>
                  I&apos;m {site.callName}, a frontend developer who sits right where design and engineering overlap. I care about
                  the details most people never notice — the easing of a hover, the rhythm of a scroll, the first 100 ms of a page load.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  For three years I&apos;ve helped businesses and brands launch websites and products that look
                  exceptional and move the numbers that matter. Every build is fast, accessible and built to last.
                </p>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-3 sm:grid-cols-3">
              {highlights.map((h, i) => (
                <Reveal key={h.k} delay={i * 0.1}>
                  <div className="glass h-full rounded-2xl p-5 transition-colors duration-500 hover:border-acid/40">
                    <p className="label text-[0.62rem] text-acid">{h.k}</p>
                    <p className="mt-2 font-display text-base font-semibold leading-snug">{h.v}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-4 lg:col-start-9 lg:-mt-24">
            <Parallax speed={0.12}>
              <Portrait />
            </Parallax>
            <div aria-hidden className="spin-slow absolute -left-10 -top-10 hidden h-28 w-28 sm:block">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path id="c2" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                </defs>
                <text className="fill-acid" style={{ fontSize: 10, letterSpacing: 2.6, fontFamily: "var(--font-jet)" }}>
                  <textPath href="#c2">DESIGN ✦ CODE ✦ MOTION ✦ PLAY ✦</textPath>
                </text>
              </svg>
            </div>
            <div aria-hidden className="float-a absolute -right-6 bottom-16 h-16 w-16 rounded-full border border-white/20 bg-ember/80 blur-[1px]" />
          </div>
        </div>

        {/* Stats: one honest headline number, set big with a supporting line */}
        <div className="mt-28 border-t border-white/10 pt-12">
          {stats.map((s) => (
            <Reveal key={s.label} className="grid items-end gap-6 sm:grid-cols-12">
              <p className="font-display text-[clamp(5rem,16vw,13rem)] font-extrabold leading-[0.8] tracking-tight sm:col-span-5">
                <Counter to={s.value} suffix={s.suffix} className="text-gradient" />
              </p>
              <div className="sm:col-span-7 sm:pb-3">
                <p className="label text-mute">{s.label}</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-bone/70">
                  Designing and building fast, accessible, motion-rich interfaces since 2023, from AI products to luxury brand sites.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Journey — pinned horizontal timeline on desktop, vertical stack on mobile */}
      <div ref={wrap} className="relative mt-24 overflow-hidden lg:flex lg:h-screen lg:items-center">
        <div ref={track} className="flex flex-col gap-6 px-5 sm:px-10 lg:flex-row lg:items-center lg:gap-10 lg:pl-[8vw] lg:will-change-transform">
          <div className="shrink-0 lg:mr-10 lg:w-[34vw]">
            <p className="label text-acid">The journey</p>
            <h3 className="mt-4 font-display text-[clamp(2.4rem,4vw,4.4rem)] font-extrabold uppercase leading-[0.9] tracking-tight">
              From curious
              <br />
              <span className="text-outline">tinkerer</span> to
              <br />
              <span className="text-gradient">creative dev</span>
            </h3>
            <p className="mt-6 max-w-sm text-bone/60">Scroll to travel through the milestones that shaped how I work.</p>
          </div>
          {journey.map((j, i) => (
            <article
              key={j.title}
              className={`journey-card glass group relative flex shrink-0 flex-col overflow-hidden rounded-[28px] p-8 transition-colors duration-500 hover:border-white/25 lg:min-h-[24rem] lg:w-[28rem] lg:p-10 ${i % 2 ? "lg:translate-y-16" : "lg:-translate-y-10"}`}
            >
              <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-3 font-display text-[11rem] font-extrabold leading-none text-white/[0.035] transition-colors duration-700 group-hover:text-white/[0.07]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center justify-between">
                <span className="label text-[0.62rem] text-mute">
                  {String(i + 1).padStart(2, "0")} / {String(journey.length).padStart(2, "0")}
                </span>
                <span className="h-2 w-2 rounded-full bg-acid shadow-[0_0_16px_#d4ff3a]" aria-hidden />
              </div>
              <p className="mt-6 font-display text-[clamp(3rem,4.4vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient">{j.year}</p>
              <div className="relative mt-auto pt-10">
                <h4 className="font-display text-2xl font-bold">{j.title}</h4>
                <p className="mt-3 max-w-[22rem] leading-relaxed text-bone/65">{j.text}</p>
              </div>
            </article>
          ))}
          <div className="hidden w-[10vw] shrink-0 lg:block" />
        </div>
        <div className="absolute bottom-12 left-[8vw] right-[8vw] hidden h-px bg-white/10 lg:block">
          <div ref={line} className="h-full origin-left" style={{ background: "var(--grad)" }} />
        </div>
      </div>
    </section>
  );
}
