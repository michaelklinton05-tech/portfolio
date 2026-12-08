"use client";

import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Runs on every navigation: a gradient curtain wipes away to reveal the new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[150] origin-top"
        style={{ background: "var(--grad)" }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[149] origin-top bg-ink"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
      />
      {/* Opacity only: a transform here would break GSAP pinning and fixed children. */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}>
        {children}
      </motion.div>
    </>
  );
}
