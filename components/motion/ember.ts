/**
 * Shared ember/fire canvas helpers. Every fire effect on the site runs through
 * one of these so the rAF rules are consistent: a single loop per canvas, dpr
 * scaling, resize handling, and (critically) the loop only runs while the
 * canvas is actually on screen. Callers must check reduced motion themselves
 * before starting — these helpers assume motion is allowed.
 */

/** Token ember colors as RGB triples (kept in sync with @theme). */
export const EMBER = {
  core: [255, 214, 160] as const,
  bright: [255, 138, 61] as const,
  ember: [230, 83, 28] as const,
  deep: [184, 53, 15] as const,
};

/**
 * Run `frame(ctx, w, h, t)` in a rAF loop, but only while `canvas` is visible.
 * Handles dpr scaling + resize. Returns a cleanup function.
 */
export function runCanvas(
  canvas: HTMLCanvasElement,
  frame: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  opts: { onResize?: (w: number, h: number) => void } = {}
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;
  let raf = 0;
  let t = 0;
  let running = false;

  const size = () => {
    w = canvas.clientWidth || canvas.offsetWidth || window.innerWidth;
    h = canvas.clientHeight || canvas.offsetHeight || window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    opts.onResize?.(w, h);
  };
  size();

  const loop = () => {
    t += 0.016;
    frame(ctx, w, h, t);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) start();
        else stop();
      }
    },
    { threshold: 0.05 }
  );
  io.observe(canvas);
  window.addEventListener("resize", size, { passive: true });

  return () => {
    stop();
    io.disconnect();
    window.removeEventListener("resize", size);
  };
}
