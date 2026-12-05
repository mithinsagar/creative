"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

/** Reduced-motion users keep fades but lose movement, site-wide. */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[115] h-[2px] origin-left bg-gradient-to-r from-rust via-ember to-glow"
      style={{ scaleX }}
    />
  );
}
