"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { runCanvas } from "./ember";

/**
 * A bed of glowing coals with rising sparks, anchored to the bottom of its
 * positioned parent. Shared by the ocakbaşı belt, the kushi rack, and the
 * intro. Under reduced motion the canvas is dropped and only the static ember
 * glow remains. Ported from design-refs/mori-sis-rafi.html + mori-ocakbasi.html.
 */
export default function EmberGrill({
  density = 1,
  className = "",
  height = "42%",
}: {
  density?: number;
  className?: string;
  height?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const cv = ref.current;
    if (!cv) return;

    type Coal = { x: number; y: number; rx: number; ry: number; p: number; sp: number };
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; dec: number; s: number };
    let coals: Coal[] = [];
    const sparks: Spark[] = [];
    let W = 0;
    let H = 0;

    const makeCoals = () => {
      coals = [];
      const n = Math.max(8, Math.round((W / 72) * density));
      for (let i = 0; i < n; i++) {
        coals.push({
          x: ((i + 0.5) / n) * W + (Math.random() - 0.5) * 28,
          y: H - 9 - Math.random() * 12,
          rx: 22 + Math.random() * 20,
          ry: 9 + Math.random() * 7,
          p: Math.random() * 6.28,
          sp: 0.6 + Math.random() * 0.9,
        });
      }
    };

    const cleanup = runCanvas(
      cv,
      (ctx, w, h, t) => {
        W = w;
        H = h;
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        for (const c of coals) {
          const fl = 0.6 + 0.4 * Math.sin(t * c.sp + c.p);
          const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.rx * 2.4);
          g.addColorStop(0, `rgba(255,150,70,${0.5 * fl})`);
          g.addColorStop(0.4, `rgba(230,83,28,${0.3 * fl})`);
          g.addColorStop(1, "rgba(184,53,15,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, c.rx * 2.4, c.ry * 2.4, 0, 0, 6.28);
          ctx.fill();
          ctx.fillStyle = `rgba(255,210,150,${0.5 * fl})`;
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, c.rx * 0.5, c.ry * 0.5, 0, 0, 6.28);
          ctx.fill();
        }
        if (Math.random() < 0.9 * density) {
          sparks.push({
            x: Math.random() * w,
            y: h - 6,
            vx: (Math.random() - 0.5) * 0.6,
            vy: -(0.7 + Math.random() * 1.6),
            life: 1,
            dec: 0.006 + Math.random() * 0.012,
            s: 1 + Math.random() * 2,
          });
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          const e = sparks[i];
          e.x += e.vx;
          e.y += e.vy;
          e.vy -= 0.004;
          e.vx += (Math.random() - 0.5) * 0.08;
          e.life -= e.dec;
          if (e.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const a = Math.max(0, e.life);
          const gr = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.s * 2);
          gr.addColorStop(0, `rgba(255,195,115,${a})`);
          gr.addColorStop(1, "rgba(255,120,40,0)");
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.s * 2, 0, 6.28);
          ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      },
      { onResize: makeCoals }
    );
    return cleanup;
  }, [reduced, density]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}
      style={{ height }}
    >
      {/* Static ember glow, always present (the reduced-motion fallback). */}
      <div
        className="absolute inset-x-0 bottom-0 h-full"
        style={{
          background:
            "radial-gradient(120% 88% at 50% 122%, rgba(255,120,40,.3), transparent 64%)",
        }}
      />
      {!reduced && (
        <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
