"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups, techCloud, type SkillGroup } from "@/data/site";
import { SectionLabel, SplitReveal, Reveal, Tilt, Marquee } from "../ui/Primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

function Ring({ value, color }: { value: number; color: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: false, margin: "-8% 0px" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-lg font-bold">{value}</span>
    </div>
  );
}

function GroupCard({ group, index }: { group: SkillGroup; index: number }) {
  const [active, setActive] = useState(0);
  const avg = Math.round(group.skills.reduce((a, s) => a + s.level, 0) / group.skills.length);
  const layout = [
    "lg:col-span-7",
    "lg:col-span-5 lg:mt-24",
    "lg:col-span-5 lg:-mt-12",
    "lg:col-span-7 lg:mt-12",
  ][index];

  return (
    <Reveal className={layout} delay={index * 0.08}>
      <Tilt max={5} className="h-full rounded-[28px]">
        <div className="glass group relative h-full overflow-hidden rounded-[28px] p-7 sm:p-9">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-[80px] transition-opacity duration-700 group-hover:opacity-60"
            style={{ background: group.accent }}
          />
          <div className="relative flex items-start justify-between gap-6">
            <div>
              <p className="label text-[0.65rem]" style={{ color: group.accent }}>
                {String(index + 1).padStart(2, "0")} / Discipline
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-tight">{group.title}</h3>
              <p className="mt-2 text-bone/60">{group.blurb}</p>
            </div>
            <Ring value={avg} color={group.accent} />
          </div>

          <ul className="relative mt-8 space-y-1" role="list">
            {group.skills.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-expanded={active === i}
                  className="w-full rounded-xl px-3 py-3 text-left transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className={`font-display text-lg font-semibold transition-colors ${active === i ? "text-bone" : "text-bone/60"}`}>{s.name}</span>
                    <span className="label text-[0.65rem] text-mute">{s.level}%</span>
                  </div>
                  <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${group.accent}, #f2efe9)` }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: false, margin: "-8% 0px" }}
                      transition={{ duration: 1.6, ease: EASE, delay: 0.1 * i }}
                    />
                  </div>
                  <AnimatePresence initial={false}>
                    {active === i && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden text-sm leading-relaxed text-bone/60"
                      >
                        <span className="block pt-3">{s.note}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Tilt>
    </Reveal>
  );
}

function TechChip({ name, i }: { name: string; i: number }) {
  const hues = ["#4d6bff", "#9b5cff", "#ff6a2b", "#d4ff3a"];
  const c = hues[i % hues.length];
  return (
    <motion.div
      whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="group mx-2 flex items-center gap-4 rounded-full border border-white/10 bg-white/[0.025] py-3 pl-3 pr-6 transition-colors duration-500 hover:border-white/25"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-full border border-white/10">
        <span className="h-2 w-2 rounded-full transition-transform duration-500 group-hover:scale-[2.2]" style={{ background: c, boxShadow: `0 0 14px ${c}` }} />
      </span>
      <span className="font-display text-lg font-semibold whitespace-nowrap">{name}</span>
      <span className="label text-[0.58rem] text-mute">{String(i + 1).padStart(2, "0")}</span>
    </motion.div>
  );
}

export default function Skills() {
  const half = Math.ceil(techCloud.length / 2);
  return (
    <section id="skills" className="relative overflow-hidden py-32 sm:py-44" aria-labelledby="skills-title">
      <div aria-hidden className="absolute left-[-10rem] top-1/3 h-[34rem] w-[34rem] rounded-full bg-volt/20 blur-[140px]" />
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel n="02" text="Skills & technologies" />
            <h2 id="skills-title" className="mt-10 font-display text-[clamp(2.2rem,9vw,9rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
              <SplitReveal text="The" /> <SplitReveal text="toolkit" wordClassName="text-outline" delay={0.1} />
              <br />
              <SplitReveal text="behind the" delay={0.2} /> <SplitReveal text="magic" wordClassName="text-gradient" delay={0.3} />
            </h2>
          </div>
          <Reveal className="lg:col-span-4">
            <p className="text-lg text-bone/65">
              A blend of engineering rigour and visual craft. Hover or tap any skill to see how I use it day to day.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-12">
          {skillGroups.map((g, i) => (
            <GroupCard key={g.title} group={g} index={i} />
          ))}
        </div>
      </div>

      <div className="mt-28 space-y-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <Marquee duration={45} items={techCloud.slice(0, half).map((t, i) => <TechChip key={t} name={t} i={i} />)} />
        <Marquee duration={50} reverse items={techCloud.slice(half).map((t, i) => <TechChip key={t} name={t} i={i + half} />)} />
      </div>
    </section>
  );
}
