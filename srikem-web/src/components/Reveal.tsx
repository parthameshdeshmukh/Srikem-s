"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const initialOffset =
    direction === "left"
      ? { x: -18, y: 0, scale: 1 }
      : direction === "right"
      ? { x: 18, y: 0, scale: 1 }
      : direction === "scale"
      ? { x: 0, y: 8, scale: 0.985 }
      : { x: 0, y: 18, scale: 1 };

  // Always start at opacity: 1 so fast scrollers, crawlers, and screen readers never see blank gaps
  return (
    <motion.div
      initial={{ opacity: 1, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
