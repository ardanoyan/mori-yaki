"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * Parallax drift driven by the element's progress through the viewport.
 * Ports the prototype's `[data-drift]` concept-kanji effect. Transform only.
 */
export default function Drift({
  children,
  dir = 1,
  amount = 60,
  className = "",
}: {
  children: React.ReactNode;
  dir?: number;
  amount?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [(0 - 0.5) * amount * dir, (1 - 0.5) * amount * dir]
  );

  return (
    <motion.span
      ref={ref}
      className={className}
      style={reduced ? undefined : { y }}
      aria-hidden="true"
    >
      {children}
    </motion.span>
  );
}
