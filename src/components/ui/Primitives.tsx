"use client";

import { useRef, useState, type ReactNode, type ElementType, type RefObject } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
  animate,
} from "framer-motion";
import { useEffect } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const OUT = { duration: 0.7, ease: EASE };

/* ── Two-way scroll reveal ───────────────────────────────
   Unlike a one-shot reveal, this re-arms every time the element leaves the
   viewport. `from` says which edge it sits beyond (or came in through):
   1 = below the viewport (scrolling down), -1 = above it (scrolling up).
   Reveals use it to play mirrored when you scroll back up. */
export type RevealState = { inView: boolean; from: 1 | -1 };

export function useScrollReveal(ref: RefObject<Element | null>, margin = "-8% 0px -8% 0px"): RevealState {
  const [state, setState] = useState<RevealState>({ inView: false, from: 1 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const vh = e.rootBounds?.height ?? window.innerHeight;
        setState({ inView: e.isIntersecting, from: e.boundingClientRect.top < vh / 2 ? -1 : 1 });
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return state;
}

/* ── Scroll progress bar ─────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left"
      style={{ scaleX, background: "var(--grad)" }}
    />
  );
}

/* ── Magnetic wrapper ────────────────────────────────── */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Split text reveal (word-by-word, masked) ────────── */
export function SplitReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.06,
  wordClassName = "",
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  wordClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { inView, from } = useScrollReveal(ref);
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const n = words.length;
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${wordClassName}`}
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            animate={
              reduce
                ? undefined
                : inView
                  ? // Scrolling up mirrors it: words drop in from above, last word first.
                    { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE, delay: delay + (from === 1 ? i : n - 1 - i) * stagger } }
                  : { y: `${110 * from}%`, rotate: 4 * from, transition: OUT }
            }
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ── Character scramble-in for labels ───────────────── */
export function CharReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { inView, from } = useScrollReveal(ref);
  const reduce = useReducedMotion();
  const n = text.length;
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={
            reduce
              ? undefined
              : inView
                ? { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE, delay: delay + (from === 1 ? i : n - 1 - i) * 0.025 } }
                : { opacity: 0, y: 12 * from, filter: "blur(6px)", transition: { duration: 0.4 } }
          }
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </span>
  );
}

/* ── Generic fade-up reveal ──────────────────────────── */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 48,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { inView, from } = useScrollReveal(ref);
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={
        reduce
          ? undefined
          : inView
            ? { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay } }
            : { opacity: 0, y: y * from, transition: OUT }
      }
    >
      {children}
    </motion.div>
  );
}

/* ── Clip-path image/panel reveal ────────────────────── */
export function ClipReveal({
  children,
  className = "",
  innerClassName = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
}) {
  // The observer watches the unclipped outer box: Chrome reports a fully
  // clip-pathed element as not intersecting, so it would never reveal.
  const ref = useRef<HTMLDivElement>(null);
  const { inView, from } = useScrollReveal(ref);
  const reduce = useReducedMotion();
  // Wipes up from the bottom edge on the way down, down from the top edge on the way up.
  const hidden = from === 1 ? "inset(100% 0% 0% 0% round 24px)" : "inset(0% 0% 100% 0% round 24px)";
  return (
    <div ref={ref} className={className}>
      <motion.div
        className={`absolute inset-0 overflow-hidden rounded-[inherit] ${innerClassName}`}
        initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 24px)", scale: 1.08 }}
        animate={
          reduce
            ? undefined
            : inView
              ? { clipPath: "inset(0% 0% 0% 0% round 24px)", scale: 1, transition: { duration: 1.4, ease: EASE, delay } }
              : { clipPath: hidden, scale: 1.08, transition: { duration: 0.9, ease: EASE } }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── 3D tilt card ────────────────────────────────────── */
export function Tilt({
  children,
  className = "",
  max = 10,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareBg = useTransform([gx, gy], ([a, b]) => `radial-gradient(circle at ${a}% ${b}%, rgba(255,255,255,0.18), transparent 55%)`);
  return (
    <motion.div
      ref={ref}
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      {glare && !reduce && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay" style={{ background: glareBg }} />
      )}
    </motion.div>
  );
}

/* ── Parallax wrapper ────────────────────────────────── */
export function Parallax({ children, speed = 0.2, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* ── Animated counter ───────────────────────────────── */
export function Counter({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { inView } = useScrollReveal(ref);
  const [val, setVal] = useState(0);
  const current = useRef(0);
  useEffect(() => {
    // Counts up on the way in, winds back down to 0 on the way out.
    const ctrl = animate(current.current, inView ? to : 0, {
      duration: inView ? 2.2 : 0.8,
      ease: EASE,
      onUpdate: (v) => {
        current.current = v;
        setVal(Math.round(v));
      },
    });
    return () => ctrl.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {val}
      {suffix}
    </span>
  );
}

/* ── Marquee ────────────────────────────────────────── */
export function Marquee({ items, duration = 30, className = "", reverse = false }: { items: ReactNode[]; duration?: number; className?: string; reverse?: boolean }) {
  return (
    <div className={`relative flex overflow-hidden ${className}`} aria-hidden>
      <div
        className="marquee-track flex shrink-0 items-center"
        style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((it, i) => (
          <div key={i} className="shrink-0">
            {it}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Section heading with index number ──────────────── */
export function SectionLabel({ n, text, className = "" }: { n: string; text: string; className?: string }) {
  return (
    <div className={`label flex items-center gap-4 text-mute ${className}`}>
      <span className="text-acid">{n}</span>
      <span className="h-px w-12 bg-white/20" />
      <CharReveal text={text} />
    </div>
  );
}
