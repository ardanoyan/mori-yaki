"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import dragon from "@/public/assets/brand/dragon.png";

/**
 * Faint gold-dragon watermark with scroll parallax + a soft ember glow behind
 * it, so it reads as "lit" on the sumi background. Decorative, aria-hidden.
 * Static (no drift) under reduced motion.
 */
export default function DragonBackdrop({
  className = "",
  opacity = 0.12,
  drift = 80,
  glow = true,
}: {
  className?: string;
  opacity?: number;
  drift?: number;
  glow?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
    >
      <motion.div style={reduced ? undefined : { y }} className="relative">
        {glow && (
          <div
            className="absolute inset-0 -z-10 scale-[1.6]"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(230,83,28,.22), rgba(184,53,15,.08) 38%, transparent 66%)",
            }}
          />
        )}
        <Image
          src={dragon}
          alt=""
          priority={false}
          sizes="(max-width: 768px) 70vw, 40vw"
          style={{ opacity }}
          className="h-auto w-full"
        />
      </motion.div>
    </div>
  );
}
