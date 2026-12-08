"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { getLenis, prefersReducedMotion } from "@/lib/scroll";
import { markIntroDone } from "@/lib/intro";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Counter-driven intro curtain. Shown once per browser session. */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    if (seen || prefersReducedMotion()) {
      // Already seen this session: lift the curtain on the next tick.
      const t = window.setTimeout(() => {
        setDone(true);
        markIntroDone();
      }, 0);
      return () => window.clearTimeout(t);
    }
    getLenis()?.stop();
    let n = 0;
    const id = window.setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 9));
      setCount(n);
      if (n >= 100) {
        window.clearInterval(id);
        window.setTimeout(() => {
          setDone(true);
          try {
            sessionStorage.setItem("intro-seen", "1");
          } catch {}
          getLenis()?.start();
          window.setTimeout(() => markIntroDone(), 500);
        }, 350);
      }
    }, 55);
    return () => window.clearInterval(id);
  }, []);


  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.1, ease: EASE }}
          aria-hidden
        >
          <div className="label flex justify-between text-mute">
            <span>{site.firstName} {site.lastName}</span>
            <span>Portfolio © {site.year}</span>
          </div>
          <div className="relative">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(1.5rem,4vw,3rem)] font-bold"
              >
                Crafting <span className="text-gradient">experiences</span>
              </motion.p>
            </div>
            <div className="mt-6 h-px w-full bg-white/10">
              <div className="h-px transition-[width] duration-150" style={{ width: `${count}%`, background: "var(--grad)" }} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="label text-mute">Loading</span>
            <span className="font-display text-[clamp(5rem,18vw,16rem)] font-extrabold leading-[0.8] tabular-nums">
              {count}
              <span className="text-gradient">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
