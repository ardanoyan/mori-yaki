"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Heading mask reveal: clipped wrapper, inner slides translateY(115%) -> 0.
 * Ports the prototype's `.mask` effect. Static under reduced motion.
 */
export default function MaskText({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <span
      className={`block overflow-hidden ${className}`}
      style={{ padding: "0.14em 0", margin: "-0.14em 0" }}
    >
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
