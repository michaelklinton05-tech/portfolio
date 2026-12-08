"use client";

import { useId, type ReactNode } from "react";
import type { Project } from "@/data/site";

/**
 * Code-drawn project previews (no image files needed), modelled on the real
 * sites' own type, colour and layout so they read as screenshots.
 *
 * Everything inside is sized in `em` from a root font-size set in container
 * units, so one drawing scales cleanly from a 300px card to a 1700px hero.
 * `view="hero"` is the landing screen; `view="detail"` is an inner screen,
 * used where the same project appears twice (gallery, overlap card).
 */

export type PreviewView = "hero" | "detail";

/* Root: container + em scale. Narrow (portrait) frames get a larger scale and a stacked layout. */
function Screen({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className="@container absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 text-[1.5cqw] @max-2xl:text-[2.9cqw] ${className}`} style={style}>
        {children}
      </div>
    </div>
  );
}

/* ── KaTeX-style maths ─────────────────────────────── */
function Frac({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="mx-[0.12em] inline-flex flex-col items-center align-middle text-[0.82em] leading-[1.15]">
      <span className="px-[0.12em]">{n}</span>
      <span className="w-full border-t-[0.06em] border-current px-[0.12em] text-center">{d}</span>
    </span>
  );
}
const I = ({ children }: { children: ReactNode }) => <i className="font-normal">{children}</i>;
const dydx = <Frac n={<><I>dy</I></>} d={<><I>dx</I></>} />;
const ddx = <Frac n={<I>d</I>} d={<><I>dx</I></>} />;

/* ── MathMate ──────────────────────────────────────── */
const MM = { bg: "#0a0f1d", surface: "#111830", raised: "#18213b", line: "#232e4d", blue: "#2563eb", lav: "#8f9bff", text: "#e8ebf6", mute: "#8b93ad" };

function MathNav() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-[0.55em]">
        <span className="grid h-[1.9em] w-[1.9em] place-items-center rounded-[0.5em] text-[1em] font-bold text-white" style={{ background: MM.blue }}>
          Σ
        </span>
        <span className="text-[0.95em] font-bold tracking-[-0.01em]">MathMate</span>
      </div>
      <div className="flex items-center gap-[0.5em]">
        <span className="grid h-[2em] w-[2em] place-items-center rounded-[0.55em] border text-[0.8em]" style={{ borderColor: MM.line, color: MM.mute }}>
          ☼
        </span>
        <span className="rounded-[0.55em] border px-[0.9em] py-[0.45em] text-[0.72em] font-semibold" style={{ borderColor: MM.line }}>
          Log in
        </span>
      </div>
    </div>
  );
}

function ExampleCard() {
  return (
    <div
      className="rounded-[1.1em] border p-[1.1em] shadow-[0_2em_4em_-1.5em_rgba(0,0,0,0.7)] transition-transform duration-1000 group-hover:-translate-y-[0.4em]"
      style={{ background: MM.surface, borderColor: MM.line }}
    >
      <p className="text-[0.58em] font-bold uppercase tracking-[0.14em]" style={{ color: MM.mute }}>
        Example
      </p>
      <p className="mt-[0.7em] text-[0.82em]">
        Differentiate{" "}
        <span className="f-stix text-[1.12em]">
          <I>y</I> = 3<I>x</I>
          <sup>2</sup> + 5<I>x</I> − 7
        </span>
      </p>
      <div className="mt-[0.8em] rounded-[0.8em] p-[0.9em]" style={{ background: MM.raised }}>
        <p className="text-[0.78em] font-bold">
          Power rule:{" "}
          <span className="f-stix text-[1.15em] font-normal">
            {ddx}
            <I>x</I>
            <sup>
              <I>n</I>
            </sup>{" "}
            = <I>n</I>
            <I>x</I>
            <sup>
              <I>n</I>−1
            </sup>
          </span>
        </p>
        <p className="f-stix mt-[0.55em] text-center text-[0.95em]">
          {dydx} = 3 · 2<I>x</I> + 5 − 0
        </p>
      </div>
      <div className="relative mt-[0.8em] overflow-hidden rounded-[0.8em] py-[0.85em] text-center text-white" style={{ background: MM.blue }}>
        <span className="f-stix text-[1.15em]">
          {dydx} = 6<I>x</I> + 5
        </span>
        {/* sheen on hover */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-20deg] bg-white/25 transition-transform duration-[1.2s] group-hover:translate-x-[420%]" />
      </div>
      <p className="mt-[0.7em] flex items-center gap-[0.4em] text-[0.6em]" style={{ color: MM.mute }}>
        <svg viewBox="0 0 16 16" className="h-[1.2em] w-[1.2em]" aria-hidden>
          <path d="M8 1.5 13.5 4v4c0 3-2.4 5.4-5.5 6.5C4.9 13.4 2.5 11 2.5 8V4L8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="m5.6 8.1 1.7 1.7 3.2-3.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        Answers are checked where possible.
      </p>
    </div>
  );
}

function MathHero() {
  return (
    <Screen className="f-jakarta flex flex-col px-[5%] pt-[2.4%]" style={{ background: MM.bg, color: MM.text }}>
      <div aria-hidden className="absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full opacity-40 blur-[6em]" style={{ background: MM.blue }} />
      <div aria-hidden className="absolute -bottom-[40%] right-[-5%] h-[70%] w-[45%] rounded-full opacity-25 blur-[6em]" style={{ background: "#8b5cf6" }} />
      <div className="relative">
        <MathNav />
      </div>
      <div className="relative my-auto grid items-center gap-[2em] @2xl:grid-cols-[1.05fr_1fr] @2xl:gap-[3em]">
        <div>
          <span className="inline-block rounded-full px-[0.8em] py-[0.3em] text-[0.62em] font-semibold" style={{ background: "#2563eb26", color: "#9db4ff" }}>
            AI-powered maths tutor
          </span>
          <p className="mt-[0.6em] text-[2.7em] font-extrabold leading-[1.02] tracking-[-0.035em] @max-2xl:text-[2.3em]">
            Don&rsquo;t just get
            <br />
            the answer.
            <br />
            <span style={{ color: MM.lav }}>Understand it.</span>
          </p>
          <p className="mt-[0.9em] max-w-[24em] text-[0.82em] leading-[1.5]" style={{ color: MM.mute }}>
            Snap, speak or type a question. MathMate solves it and teaches you each step at your level.
          </p>
          <div className="mt-[1.2em] flex gap-[0.6em] text-[0.74em] font-semibold @max-2xl:hidden">
            <span className="rounded-[0.6em] px-[1.1em] py-[0.7em] text-white" style={{ background: MM.blue }}>
              Get started
            </span>
            <span className="rounded-[0.6em] px-[1.1em] py-[0.7em]" style={{ background: "#2563eb26", color: "#9db4ff" }}>
              Open the app
            </span>
          </div>
        </div>
        <ExampleCard />
      </div>
    </Screen>
  );
}

function MathDetail() {
  const steps: [string, ReactNode][] = [
    ["Given", <><I>y</I> = 3<I>x</I><sup>2</sup> + 5<I>x</I> − 7</>],
    ["Required", dydx],
    ["Formula", <>{ddx}<I>x</I><sup><I>n</I></sup> = <I>n</I><I>x</I><sup><I>n</I>−1</sup></>],
    ["Step 1", <>{ddx}(3<I>x</I><sup>2</sup>) = 6<I>x</I></>],
    ["Step 2", <>{ddx}(5<I>x</I>) = 5</>],
    ["Step 3", <>{ddx}(−7) = 0</>],
  ];
  return (
    <Screen className="f-jakarta px-[5%] pt-[2.4%]" style={{ background: MM.bg, color: MM.text }}>
      <div aria-hidden className="absolute -right-[15%] -top-[35%] h-[80%] w-[60%] rounded-full opacity-30 blur-[6em]" style={{ background: MM.blue }} />
      <div className="relative">
        <MathNav />
      </div>
      <div className="relative mt-[1.6em] grid gap-[1.2em] @2xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[1.1em] border p-[1.1em]" style={{ background: MM.surface, borderColor: MM.line }}>
          <div className="flex items-center justify-between">
            <p className="text-[0.95em] font-bold">Solution</p>
            <div className="flex gap-[0.3em] text-[0.6em] font-semibold">
              {["Steps", "Tutor", "Practice"].map((t, i) => (
                <span key={t} className="rounded-full px-[0.8em] py-[0.3em]" style={i === 0 ? { background: MM.blue, color: "#fff" } : { color: MM.mute, border: `1px solid ${MM.line}` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ol className="mt-[0.8em] divide-y" style={{ borderColor: MM.line }}>
            {steps.map(([k, v], i) => (
              <li
                key={k}
                className="flex items-center gap-[1em] py-[0.42em] transition-transform duration-700 group-hover:translate-x-[0.25em]"
                style={{ borderColor: MM.line, transitionDelay: `${i * 40}ms` }}
              >
                <span className="w-[5.2em] shrink-0 text-[0.62em] font-bold uppercase tracking-[0.1em]" style={{ color: i < 3 ? MM.lav : MM.mute }}>
                  {k}
                </span>
                <span className="f-stix text-[0.95em]">{v}</span>
              </li>
            ))}
          </ol>
          <div className="mt-[0.7em] flex items-center justify-between rounded-[0.8em] px-[1em] py-[0.7em] text-white" style={{ background: MM.blue }}>
            <span className="text-[0.62em] font-bold uppercase tracking-[0.12em] opacity-80">Final answer</span>
            <span className="f-stix text-[1.1em]">
              {dydx} = 6<I>x</I> + 5
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-[0.6em] @max-2xl:hidden">
          <p className="text-[0.58em] font-bold uppercase tracking-[0.14em]" style={{ color: MM.mute }}>
            Ask why
          </p>
          <p className="ml-auto max-w-[85%] rounded-[0.9em] rounded-br-[0.25em] px-[0.9em] py-[0.6em] text-[0.74em] text-white" style={{ background: MM.blue }}>
            Why does the −7 disappear?
          </p>
          <p className="max-w-[92%] rounded-[0.9em] rounded-bl-[0.25em] border px-[0.9em] py-[0.6em] text-[0.74em] leading-[1.5]" style={{ background: MM.surface, borderColor: MM.line }}>
            A constant never changes as <span className="f-stix italic">x</span> changes, so its rate of change is 0.
          </p>
          <div className="mt-auto rounded-[0.9em] border p-[0.8em]" style={{ background: MM.surface, borderColor: MM.line }}>
            <p className="text-[0.58em] font-bold uppercase tracking-[0.14em]" style={{ color: MM.mute }}>
              Practise it
            </p>
            <p className="f-stix mt-[0.4em] text-[0.95em]">
              Differentiate <I>y</I> = 4<I>x</I>
              <sup>3</sup> − 2<I>x</I>
            </p>
            <div className="mt-[0.5em] flex gap-[0.35em] text-[0.6em] font-semibold">
              <span className="rounded-[0.5em] px-[0.8em] py-[0.35em]" style={{ background: "#2563eb26", color: "#9db4ff" }}>
                Hint
              </span>
              <span className="rounded-[0.5em] px-[0.8em] py-[0.35em] text-white" style={{ background: MM.blue }}>
                Check
              </span>
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ── Luxury Realtor ────────────────────────────────── */
const LR = { ink: "#121814", green: "#1b2620", cream: "#ece6dc", paper: "#f6f2ea", gold: "#c9a96a", goldDeep: "#8a6d35", text: "#f1ece2", mute: "#a6a596" };

/** Modern villa at dusk. Lit glass, timber soffit, still pool. */
function Villa({ day = false, className = "" }: { day?: boolean; className?: string }) {
  const wall = day ? "#f3f1ec" : "#4a4f49";
  const wallShade = day ? "#d9d6cf" : "#353a35";
  const soffit = day ? "#9a5f35" : "#6b4228";
  const id = "v" + useId().replace(/[^a-zA-Z0-9]/g, "") + (day ? "d" : "n");
  // Lit interiors: warm at the ceiling, falling off towards the floor.
  const glass = day ? "#2a3a40" : `url(#glass-${id})`;
  const glassDim = day ? "#3c4f57" : `url(#glassdim-${id})`;
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" x2="0" y1="0" y2="1">
          {day ? (
            <>
              <stop offset="0" stopColor="#4d86c4" />
              <stop offset="0.7" stopColor="#a9c9e6" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#152321" />
              <stop offset="0.55" stopColor="#3b4a43" />
              <stop offset="0.8" stopColor="#8a6f4f" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`pool-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={day ? "#5fa7b8" : "#1d3a38"} />
          <stop offset="1" stopColor={day ? "#2f6f80" : "#0f1f1d"} />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe2b0" />
          <stop offset="1" stopColor="#c98a4a" />
        </linearGradient>
        <linearGradient id={`glassdim-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e9b46e" />
          <stop offset="1" stopColor="#8a5a2e" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf8a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffcf8a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="400" fill={`url(#sky-${id})`} />
      {/* distant tree line */}
      <path d="M0 250 Q40 225 80 240 T170 232 T260 244 T360 228 T470 240 T600 230 V300 H0Z" fill={day ? "#5d7a5a" : "#1a2420"} />
      {!day && <ellipse cx="330" cy="240" rx="230" ry="80" fill={`url(#glow-${id})`} />}
      {/* lower volume */}
      <rect x="120" y="215" width="400" height="80" fill={wallShade} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={140 + i * 74} y="226" width="62" height="62" fill={i % 2 ? glassDim : glass} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={`m${i}`} x={140 + i * 74 + 30} y="226" width="1.5" height="62" fill={wallShade} />
      ))}
      {/* cantilevered upper volume */}
      <rect x="180" y="140" width="380" height="18" fill={wall} />
      <rect x="180" y="158" width="380" height="8" fill={soffit} />
      <rect x="200" y="166" width="300" height="49" fill={wallShade} />
      <rect x="215" y="172" width="120" height="40" fill={glass} />
      <rect x="345" y="172" width="140" height="40" fill={glassDim} />
      <rect x="500" y="158" width="60" height="57" fill={wall} />
      {/* roof slab + side wall */}
      <rect x="100" y="205" width="440" height="10" fill={wall} />
      <rect x="520" y="205" width="22" height="90" fill={wall} />
      {/* terrace + pool */}
      <rect x="60" y="295" width="540" height="10" fill={day ? "#e7e2d8" : "#2c302b"} />
      <rect x="0" y="305" width="600" height="95" fill={`url(#pool-${id})`} />
      {/* reflections */}
      {!day &&
        [0, 1, 2, 3, 4].map((i) => (
          <rect key={`r${i}`} x={145 + i * 74} y={312 + (i % 2) * 6} width="50" height="2" fill="#ffcf8a" opacity={0.35 - (i % 2) * 0.12} />
        ))}
      {/* palm */}
      <g fill={day ? "#2f4a33" : "#0d1411"}>
        <path d="M58 300 C62 240 66 200 74 160 L78 161 C72 200 68 240 64 300Z" />
        <path d="M76 160 C50 150 30 160 14 178 C40 164 58 162 76 164Z" />
        <path d="M76 160 C96 140 122 140 142 150 C118 148 98 152 78 164Z" />
        <path d="M76 160 C70 132 54 118 36 112 C56 126 66 140 74 162Z" />
        <path d="M76 160 C92 128 110 118 128 116 C108 128 94 142 80 164Z" />
      </g>
    </svg>
  );
}

function RealtyNav({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center justify-between" style={{ color: LR.text }}>
      <div className="flex items-center gap-[0.6em]">
        <span className="f-cormorant grid h-[2.2em] w-[2.2em] place-items-center border text-[0.85em]" style={{ borderColor: `${LR.text}99` }}>
          AO
        </span>
        <span className="leading-[1.1]">
          <span className="f-cormorant block text-[0.92em]">Adaeze Okafor</span>
          <span className="block text-[0.42em] font-semibold uppercase tracking-[0.2em]" style={{ color: LR.mute }}>
            Private Property
          </span>
        </span>
      </div>
      {!compact && (
        <div className="flex gap-[1.6em] text-[0.48em] font-semibold uppercase tracking-[0.16em] @max-2xl:hidden">
          {["Home", "About", "Properties", "Services", "Insights", "Contact"].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
      <span className="border px-[1.1em] py-[0.7em] text-[0.46em] font-semibold uppercase tracking-[0.16em]" style={{ borderColor: `${LR.text}66` }}>
        Book a consultation
      </span>
    </div>
  );
}

function RealtyHero() {
  return (
    <Screen className="flex flex-col px-[4.5%] pt-[2.4%] font-sans" style={{ background: LR.ink, color: LR.text }}>
      {/* Dusk residence, sunk into the green like the real hero photo */}
      <div aria-hidden className="absolute inset-y-0 right-0 w-[68%] transition-transform duration-[1.6s] group-hover:scale-[1.04] @max-2xl:w-full">
        <Villa className="h-full w-full opacity-90" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${LR.ink} 0%, ${LR.ink}dd 28%, ${LR.ink}55 62%, ${LR.ink}22 100%), linear-gradient(0deg, ${LR.ink} 0%, transparent 35%)` }} />
        <div className="absolute inset-0 @max-2xl:bg-[linear-gradient(0deg,#121814_10%,#121814cc_50%,#12181466_100%)]" />
      </div>
      <div className="relative">
        <RealtyNav />
      </div>
      <div className="relative my-auto">
        <p className="flex items-center gap-[0.8em] text-[0.5em] font-semibold uppercase tracking-[0.24em]" style={{ color: LR.gold }}>
          <span className="h-px w-[3.5em] origin-left transition-transform duration-700 group-hover:scale-x-150" style={{ background: LR.gold }} />
          Private real estate consultancy
        </p>
        <p className="f-cormorant mt-[0.35em] text-[4.1em] font-light leading-[1.02] tracking-[-0.01em] @max-2xl:text-[3.1em]">
          Beyond Properties.
          <br />
          <span className="ml-[1.1em] italic @max-2xl:ml-[0.5em]">A Better Way to Live.</span>
        </p>
        <p className="mt-[0.9em] max-w-[23em] text-[0.68em] leading-[1.6]" style={{ color: "#cfcabd" }}>
          Connecting discerning buyers, investors and homeowners with exceptional real estate opportunities across Nigeria and beyond.
        </p>
        <div className="mt-[1.3em] flex gap-[0.6em] text-[0.48em] font-semibold uppercase tracking-[0.18em]">
          <span className="px-[1.6em] py-[1.2em]" style={{ background: LR.gold, color: LR.ink }}>
            Explore properties →
          </span>
          <span className="border px-[1.6em] py-[1.2em]" style={{ borderColor: `${LR.text}66` }}>
            Work with me
          </span>
        </div>
      </div>
      <div className="relative mb-[2.2%] flex items-center justify-between border-t pt-[0.9em] text-[0.42em] font-semibold uppercase tracking-[0.2em]" style={{ borderColor: `${LR.text}22`, color: LR.mute }}>
        <span>
          Nigeria <span className="mx-[0.8em] opacity-50">|</span> International
        </span>
        <span className="flex items-center gap-[1.4em] @max-2xl:hidden">
          <span className="text-right normal-case tracking-normal">
            <span className="f-cormorant block text-[2.3em] italic" style={{ color: LR.text }}>
              Adaeze Okafor
            </span>
            <span className="block uppercase tracking-[0.2em]">Property consultant</span>
          </span>
          Scroll
        </span>
      </div>
    </Screen>
  );
}

function Listing({ title, place, meta, day, shift = 0 }: { title: string; place: string; meta: string; day?: boolean; shift?: number }) {
  return (
    <div className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.4s] group-hover:scale-[1.05]" style={{ transform: `translateX(${shift}%)` }}>
          <Villa day={day} className="h-full w-[130%]" />
        </div>
        <div className="absolute left-[0.8em] top-[0.8em] flex gap-[0.4em] text-[0.42em] font-semibold uppercase tracking-[0.16em]">
          <span className="flex items-center gap-[0.5em] px-[0.9em] py-[0.6em]" style={{ background: LR.paper, color: LR.ink }}>
            <span className="h-[0.6em] w-[0.6em] rounded-full bg-[#3f8a5c]" /> Available
          </span>
          <span className="px-[0.9em] py-[0.6em]" style={{ background: LR.ink, color: LR.text }}>
            Demo listing
          </span>
        </div>
      </div>
      <p className="mt-[0.7em] text-[0.44em] font-semibold uppercase tracking-[0.2em]" style={{ color: LR.goldDeep }}>
        {place}
      </p>
      <p className="f-cormorant mt-[0.15em] text-[1.4em] leading-[1.1]">{title}</p>
      <p className="mt-[0.2em] text-[0.55em]" style={{ color: "#6d6a60" }}>
        {meta}
      </p>
    </div>
  );
}

function RealtyDetail() {
  return (
    <Screen className="px-[5%] pt-[4%] font-sans" style={{ background: LR.cream, color: LR.ink }}>
      <p className="flex items-center gap-[0.8em] text-[0.48em] font-semibold uppercase tracking-[0.24em]" style={{ color: LR.goldDeep }}>
        <span className="h-px w-[3.5em]" style={{ background: LR.goldDeep }} />
        The collection
      </p>
      <p className="f-cormorant mt-[0.3em] text-[2.6em] font-light leading-[1.05] tracking-[-0.01em]">
        Exceptional Spaces.
        <br />
        Extraordinary Possibilities.
      </p>
      <div className="mt-[1.1em] flex gap-[1.8em] border-b pb-[0.7em] text-[0.44em] font-semibold uppercase tracking-[0.18em]" style={{ borderColor: "#cbc3b3", color: "#8d877a" }}>
        <span style={{ color: LR.ink }}>All</span>
        <span>Luxury homes</span>
        <span>Apartments</span>
        <span className="@max-2xl:hidden">Land &amp; development</span>
        <span className="@max-2xl:hidden">Investment</span>
      </div>
      <div className="mt-[1.4em] grid grid-cols-2 gap-[1.6em] @max-2xl:grid-cols-1">
        <Listing title="The Ivory Pavilion" place="Ikoyi, Lagos" meta="5 bed · 6 bath · 720 m²" day />
        <div className="mt-[3em] @max-2xl:hidden">
          <Listing title="Banana Island Residence" place="Banana Island, Lagos" meta="6 bed · 7 bath · 940 m²" shift={-22} />
        </div>
      </div>
    </Screen>
  );
}

export default function ProjectPreview({ project, view = "hero" }: { project: Project; view?: PreviewView }) {
  switch (project.preview) {
    case "math":
      return view === "detail" ? <MathDetail /> : <MathHero />;
    case "realty":
      return view === "detail" ? <RealtyDetail /> : <RealtyHero />;
  }
}
