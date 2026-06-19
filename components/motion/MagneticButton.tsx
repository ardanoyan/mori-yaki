"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Magnetic CTA: follows the pointer slightly on fine-pointer desktop only.
 * Inert under reduced motion or touch. Ports the prototype's `#magBtn`.
 */
export default function MagneticButton({
  href,
  children,
  className = "btn",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || !window.matchMedia("(pointer:fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </Link>
  );
}
