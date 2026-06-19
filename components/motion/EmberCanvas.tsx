"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/** Rising ember particles. Desktop + non-reduced-motion only. pointer-events:none. */
export default function EmberCanvas() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;

    let w = 0;
    let h = 0;
    const size = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    };
    size();
    window.addEventListener("resize", size, { passive: true });

    type P = {
      x: number;
      y: number;
      r: number;
      s: number;
      d: number;
      a: number;
      tw: number;
      p: number;
    };
    const spawn = (): P => ({
      x: Math.random() * w,
      y: h + Math.random() * h * 0.4,
      r: Math.random() * 1.8 + 0.5,
      s: Math.random() * 0.5 + 0.18,
      d: Math.random() * 0.6 - 0.3,
      a: Math.random() * 0.5 + 0.25,
      tw: Math.random() * 0.02 + 0.005,
      p: Math.random() * 6.28,
    });

    const N = Math.min(34, Math.round(window.innerWidth / 40));
    const parts: P[] = [];
    for (let i = 0; i < N; i++) {
      const e = spawn();
      e.y = Math.random() * h;
      parts.push(e);
    }

    let raf = 0;
    const frame = () => {
      x.clearRect(0, 0, w, h);
      for (const e of parts) {
        e.y -= e.s;
        e.x += e.d * 0.4;
        e.p += e.tw;
        const fl = e.a * (0.7 + Math.abs(Math.sin(e.p)) * 0.3);
        const fa = Math.min(1, e.y / (h * 0.85));
        const g = x.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3);
        g.addColorStop(0, `rgba(255,200,140,${fl * fa})`);
        g.addColorStop(0.4, `rgba(255,120,50,${fl * fa * 0.7})`);
        g.addColorStop(1, "rgba(230,80,28,0)");
        x.fillStyle = g;
        x.beginPath();
        x.arc(e.x, e.y, e.r * 3, 0, 6.28);
        x.fill();
        if (e.y < -10 || e.x < -20 || e.x > w + 20) Object.assign(e, spawn());
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[2]"
    />
  );
}
