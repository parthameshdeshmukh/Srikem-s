"use client";

import { ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Ultra-thin Srikem Gold scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-srikem-blue via-srikem-gold to-srikem-gold origin-left z-[70] pointer-events-none"
        aria-hidden="true"
      />
      {children}
    </MotionConfig>
  );
}
