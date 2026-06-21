"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Classic "Doom" fire on a small pixel buffer (seed the bottom row hot, spread
 * upward with random decay + horizontal drift), scaled up by CSS. Pauses when
 * off screen via IntersectionObserver. Renders nothing under reduced motion
 * (the consumer shows a static ember fallback instead). Ported from
 * design-refs/mori-wordmark-ates.html.
 */
const STOPS: [number, [number, number, number, number]][] = [
  [0, [0, 0, 0, 0]],
  [8, [120, 30, 6, 40]],
  [16, [200, 60, 16, 120]],
  [24, [240, 110, 40, 200]],
  [30, [255, 170, 80, 235]],
  [34, [255, 224, 170, 255]],
  [36, [255, 248, 232, 255]],
];

function buildPalette(): number[][] {
  const pal: number[][] = [];
  for (let i = 0; i <= 36; i++) {
    let chosen = [255, 248, 232, 255];
    for (let s = 0; s < STOPS.length - 1; s++) {
      const [a, ca] = STOPS[s];
      const [b, cb] = STOPS[s + 1];
      if (i >= a && i <= b) {
        const t = (i - a) / (b - a);
        chosen = ca.map((v, k) => Math.round(v + (cb[k] - v) * t));
        break;
      }
    }
    pal[i] = chosen;
  }
  return pal;
}

export function useFireField({
  width = 420,
  ratio = 247 / 2140,
}: { width?: number; ratio?: number } = {}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const FW = width;
    const FH = Math.max(60, Math.round(FW * ratio));
    cv.width = FW;
    cv.height = FH;
    const px = new Uint8Array(FW * FH);
    const pal = buildPalette();
    const img = ctx.createImageData(FW, FH);

    const seed = () => {
      for (let x = 0; x < FW; x++) {
        px[(FH - 1) * FW + x] = 36;
        px[(FH - 2) * FW + x] = 33 + ((Math.random() * 4) | 0);
      }
    };
    const spread = () => {
      for (let y = 1; y < FH; y++) {
        for (let x = 0; x < FW; x++) {
          const s = y * FW + x;
          const r = Math.random();
          const dec = r < 0.7 ? 0 : r < 0.92 ? 1 : 2;
          let nx = x + (((Math.random() * 3) | 0) - 1);
          if (nx < 0) nx = 0;
          if (nx >= FW) nx = FW - 1;
          let v = px[s] - dec;
          if (v < 0) v = 0;
          px[(y - 1) * FW + nx] = v;
        }
      }
    };
    const render = () => {
      seed();
      spread();
      const d = img.data;
      for (let i = 0; i < FW * FH; i++) {
        const c = pal[px[i]] || pal[0];
        const o = i * 4;
        d[o] = c[0];
        d[o + 1] = c[1];
        d[o + 2] = c[2];
        d[o + 3] = c[3];
      }
      ctx.putImageData(img, 0, 0);
    };

    let raf = 0;
    let running = false;
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !running) {
            running = true;
            raf = requestAnimationFrame(loop);
          } else if (!e.isIntersecting && running) {
            running = false;
            cancelAnimationFrame(raf);
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced, width, ratio]);

  return { ref, reduced };
}
