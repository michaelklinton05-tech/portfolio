"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { experience } from "@/data/site";
import { SectionLabel, SplitReveal, Tilt } from "../ui/Primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="relative overflow-hidden bg-ink-2 py-32 sm:py-44" aria-labelledby="exp-title">
      {/* angled section transition */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-ink [clip-path:polygon(0_0,100%_0,100%_0,0_100%)]" />
      <div aria-hidden className="absolute bottom-0 right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-ember/15 blur-[140px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <SectionLabel n="04" text="Experience" />
        <h2 id="exp-title" className="mt-10 max-w-[80rem] font-display text-[clamp(1.2rem,5.4vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
          <SplitReveal text="Three years," /> <SplitReveal text="countless" wordClassName="text-outline" delay={0.1} />{" "}
          <SplitReveal text="late-night breakthroughs" wordClassName="text-gradient" delay={0.2} />
        </h2>

        <div ref={ref} className="relative mt-24">
          {/* Track */}
          <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            aria-hidden
            className="absolute bottom-0 left-4 top-0 w-px origin-top md:left-1/2"
            style={{ scaleY: reduce ? 1 : scaleY, background: "linear-gradient(to bottom, #4d6bff, #9b5cff, #ff6a2b)" }}
          />

          <ol className="space-y-16 md:space-y-28">
            {experience.map((e, i) => {
              const right = i % 2 === 1;
              return (
                <li key={e.period} className="relative grid md:grid-cols-2 md:gap-24">
                  <motion.span
                    aria-hidden
                    className="absolute left-4 top-8 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border border-white/30 bg-ink md:left-1/2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, margin: "-30% 0px" }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <span className="h-2 w-2 rounded-full bg-acid shadow-[0_0_14px_#d4ff3a]" />
                  </motion.span>

                  <motion.div
                    className={`pl-12 md:pl-0 ${right ? "md:col-start-2" : "md:text-right"}`}
                    initial={reduce ? false : { opacity: 0, x: right ? 80 : -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-15% 0px" }}
                    transition={{ duration: 1.1, ease: EASE }}
                  >
                    <Tilt max={4} className="rounded-[24px]">
                      <article className="glass group relative overflow-hidden rounded-[24px] p-8 transition-colors duration-500 hover:border-white/25">
                        <div className={`flex items-center gap-3 ${right ? "" : "md:justify-end"}`}>
                          <span className="label rounded-full bg-white/[0.06] px-3 py-1 text-[0.6rem] text-acid">{e.tag}</span>
                          <span className="label text-[0.65rem] text-mute">{e.period}</span>
                        </div>
                        <h3 className="mt-5 font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-tight">{e.role}</h3>
                        <p className="mt-1 text-gradient font-display text-lg font-semibold">{e.company}</p>
                        <ul className="mt-5 space-y-2 text-bone/65">
                          {e.points.map((pt) => (
                            <li key={pt} className={`flex gap-3 ${right ? "" : "md:flex-row-reverse"}`}>
                              <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-white/40" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <span aria-hidden className="pointer-events-none absolute -bottom-6 right-4 font-display text-8xl font-extrabold text-white/[0.03] transition-colors duration-700 group-hover:text-white/[0.07]">
                          {e.period.slice(0, 4)}
                        </span>
                      </article>
                    </Tilt>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
