"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/data/site";
import { SectionLabel, SplitReveal, Reveal, useScrollReveal } from "../ui/Primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

function Icon({ name, active, color }: { name: string; active: boolean; color: string }) {
  const stroke = active ? "#05050b" : color;
  const common = { fill: "none", stroke, strokeWidth: 2, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden>
      {name === "orbit" && (
        <>
          <circle cx="32" cy="32" r="7" {...common} fill={stroke} />
          <motion.g animate={{ rotate: active ? 360 : 0 }} transition={{ duration: 3, repeat: active ? Infinity : 0, ease: "linear" }}>
            <ellipse cx="32" cy="32" rx="26" ry="10" {...common} />
            <circle cx="58" cy="32" r="3" fill={stroke} />
          </motion.g>
          <motion.ellipse cx="32" cy="32" rx="10" ry="26" {...common} animate={{ rotate: active ? -360 : 0 }} transition={{ duration: 5, repeat: active ? Infinity : 0, ease: "linear" }} />
        </>
      )}
      {name === "stack" &&
        [0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d="M32 14 L54 26 L32 38 L10 26 Z"
            {...common}
            animate={{ y: active ? i * 10 - 2 : i * 7 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: i * 0.05 }}
          />
        ))}
      {name === "eye" && (
        <>
          <path d="M6 32 C 16 16, 48 16, 58 32 C 48 48, 16 48, 6 32 Z" {...common} />
          <motion.circle cx="32" cy="32" r="8" {...common} fill={stroke} animate={{ cx: active ? [32, 24, 40, 32] : 32 }} transition={{ duration: 2, repeat: active ? Infinity : 0 }} />
        </>
      )}
      {name === "spark" && (
        <motion.path
          d="M32 6 L37 27 L58 32 L37 37 L32 58 L27 37 L6 32 L27 27 Z"
          {...common}
          animate={{ rotate: active ? 180 : 0, scale: active ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 1.2, ease: EASE, repeat: active ? Infinity : 0, repeatType: "reverse" }}
         
        />
      )}
    </svg>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const { inView, from } = useScrollReveal(row);
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative py-32 sm:py-44" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel n="05" text="Services" />
            <h2 id="services-title" className="mt-10 font-display text-[clamp(2.8rem,8vw,8rem)] font-extrabold uppercase leading-[0.86] tracking-tight">
              <SplitReveal text="How I can" /> <SplitReveal text="help" wordClassName="text-gradient" delay={0.15} />
            </h2>
          </div>
          <Reveal className="lg:col-span-4">
            <p className="text-lg text-bone/65">From a single launch page to a full product, I bring strategy, design and engineering under one roof.</p>
          </Reveal>
        </div>

        <div ref={row} className="mt-20 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <motion.article
                key={s.title}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                aria-label={s.title}
                className="group relative flex min-h-[20rem] cursor-default transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] flex-col overflow-hidden rounded-[28px] border border-white/10 p-7 outline-none sm:p-9 lg:min-h-0"
                style={{ flexGrow: on ? 2.4 : 1, flexBasis: 0 }}
                initial={reduce ? false : { opacity: 0, y: 60 }}
                animate={
                  reduce
                    ? undefined
                    : inView
                      ? // Cards rise in left-to-right going down; drop in right-to-left coming back up.
                        { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: (from === 1 ? i : services.length - 1 - i) * 0.08 } }
                      : { opacity: 0, y: 60 * from, transition: { duration: 0.6, ease: EASE } }
                }
              >
                <motion.div
                  aria-hidden
                  className="absolute inset-0"
                  initial={false}
                  animate={{ clipPath: on ? "circle(150% at 0% 0%)" : "circle(0% at 0% 0%)" }}
                  transition={{ duration: 0.9, ease: EASE }}
                  style={{ background: s.color }}
                />
                <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />
                <div className="relative flex items-start justify-between">
                  <Icon name={s.icon} active={on} color={s.color} />
                  <span className={`label text-[0.65rem] transition-colors duration-500 ${on ? "text-ink" : "text-mute"}`}>0{i + 1}</span>
                </div>
                <div className={`relative mt-auto transition-colors duration-500 ${on ? "text-ink" : "text-bone"}`}>
                  <h3 className={`font-display font-extrabold leading-[1] tracking-tight text-[clamp(1.6rem,2.4vw,2.4rem)] ${on ? "" : "lg:rotate-180 lg:whitespace-nowrap lg:text-[1.7rem] lg:[writing-mode:vertical-rl]"}`}>{s.title}</h3>
                  <motion.div
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.0, height: on ? "auto" : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="overflow-hidden lg:max-w-md"
                  >
                    <p className="mt-4 text-base leading-relaxed opacity-80">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="label rounded-full border border-current/30 px-3 py-1.5 text-[0.6rem]">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
