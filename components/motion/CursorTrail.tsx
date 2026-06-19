"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/** Cursor ember trail. Fine-pointer desktop + non-reduced-motion only. */
export default function CursorTrail() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer:fine)").matches) return;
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

    type S = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      r: number;
    };
    let sp: S[] = [];

    const onMove = (e: PointerEvent) => {
      for (let i = 0; i < 2; i++) {
        sp.push({
          x: e.clientX + (Math.random() * 10 - 5),
          y: e.clientY + (Math.random() * 10 - 5),
          vy: -(Math.random() * 0.6 + 0.2),
          vx: Math.random() * 0.6 - 0.3,
          life: 1,
          r: Math.random() * 1.6 + 0.6,
        });
      }
      if (sp.length > 160) sp = sp.slice(-160);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const frame = () => {
      x.clearRect(0, 0, w, h);
      for (const p of sp) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        if (p.life <= 0) continue;
        const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,190,120,${p.life * 0.8})`);
        g.addColorStop(0.5, `rgba(255,110,40,${p.life * 0.5})`);
        g.addColorStop(1, "rgba(230,80,28,0)");
        x.fillStyle = g;
        x.beginPath();
        x.arc(p.x, p.y, p.r * 4, 0, 6.28);
        x.fill();
      }
      sp = sp.filter((p) => p.life > 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9000]"
    />
  );
}
