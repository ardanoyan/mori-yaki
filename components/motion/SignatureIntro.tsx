"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * SignatureIntro, the "forging" opening (acilis / title sequence).
 * Ported from design-refs/Mori Yaki Signature.dc-2.html: a dark ember field, the
 * Mori Yaki dragon emblem drawn from a single glowing line with forging sparks,
 * then the wordmark blooms. Plays once per session, lifts to reveal the site.
 * Skippable; under reduced motion it does not show at all.
 */

const DRAGON_D =
  "M 163.6 1.8 C 173.0 12.6 209.0 53.5 219.7 66.2 C 230.4 78.9 225.4 72.9 228.0 78.1 C 230.6 83.3 234.1 94.2 235.3 97.4  M 235.3 98.4 C 233.0 100.7 235.6 109.8 221.5 112.1 C 207.4 114.4 162.6 112.1 150.8 112.1  M 149.8 113.1 C 147.7 117.8 142.8 133.9 137.0 141.6 C 131.1 149.2 123.0 151.5 114.9 159.0 C 106.8 166.5 92.7 182.0 88.2 186.6  M 87.3 187.5 C 84.9 187.5 81.0 185.8 72.6 187.5 C 64.2 189.2 48.7 191.8 36.8 197.6 C 24.8 203.5 6.9 218.3 0.9 222.5  M 88.2 188.4 C 88.1 199.5 88.4 237.2 87.3 254.6 C 86.3 272.1 82.7 286.8 81.8 293.2  M 81.8 294.2 C 79.2 295.8 70.0 301.0 66.2 304.3 C 62.4 307.5 60.7 309.6 58.8 313.5 C 57.0 317.3 56.1 318.7 55.2 327.2 C 54.2 335.8 53.6 358.7 53.3 364.9  M 82.7 294.2 C 86.3 297.1 96.2 303.0 103.9 311.6 C 111.5 320.2 120.4 336.3 128.7 345.6 C 137.0 355.0 145.2 361.7 153.5 367.7 C 161.8 373.7 172.0 378.4 178.3 381.5 C 184.6 384.5 185.7 384.7 191.2 386.1 C 196.7 387.5 206.1 389.4 211.4 389.8 C 216.8 390.1 221.4 388.2 223.4 387.9  M 231.6 430.2 C 227.8 431.3 215.6 434.0 208.7 436.6 C 201.8 439.2 194.7 442.9 190.3 445.8 C 185.8 448.7 185.2 449.7 182.0 454.1 C 178.8 458.5 172.8 469.4 171.0 472.5  M 171.0 473.4 C 175.3 477.4 188.7 491.5 196.7 497.3 C 204.7 503.1 209.0 505.0 218.8 508.3 C 228.6 511.7 246.0 515.7 255.5 517.5 C 265.0 519.4 272.4 519.1 275.8 519.4  M 360.3 589.2 C 363.9 586.6 376.0 578.2 381.5 573.6 C 387.0 569.0 388.8 567.2 393.4 561.6 C 398.0 556.1 404.0 549.2 409.1 540.5 C 414.1 531.8 420.5 518.3 423.8 509.3 C 427.0 500.2 427.9 496.7 428.4 486.3 C 428.8 475.9 428.7 458.5 426.5 446.7 C 424.4 434.9 418.9 422.8 415.5 415.5 C 412.1 408.1 412.4 406.5 406.3 402.6 C 400.2 398.8 383.3 394.2 378.7 392.5  M 377.8 393.4 C 378.3 397.1 380.1 406.0 380.6 415.5 C 381.0 425.0 381.9 439.4 380.6 450.4 C 379.2 461.5 377.0 471.7 372.3 481.7 C 367.5 491.6 359.7 501.7 352.1 510.2 C 344.4 518.6 336.3 525.8 326.3 532.2 C 316.4 538.7 302.9 544.8 292.3 548.8 C 281.7 552.8 275.9 555.2 262.9 556.1 C 249.9 557.1 228.7 555.8 214.2 554.3 C 199.6 552.8 187.4 547.9 175.6 546.9 C 163.8 546.0 151.4 547.4 143.4 548.8 C 135.4 550.2 131.6 553.2 127.8 555.2 C 123.9 557.2 124.2 556.0 120.4 560.7 C 116.6 565.5 108.5 574.8 104.8 583.7 C 101.1 592.6 98.5 601.9 98.4 614.0 C 98.2 626.1 101.0 645.6 103.9 656.3 C 106.8 667.1 111.2 672.0 115.8 678.4 C 120.4 684.8 125.0 689.9 131.4 694.9 C 137.9 700.0 146.8 705.4 154.4 708.7 C 162.1 712.1 169.9 713.9 177.4 715.2 C 184.9 716.4 190.6 717.2 199.5 716.1 C 208.4 715.0 225.5 710.0 230.7 708.7  M 265.7 751.9 C 268.7 750.4 279.1 746.3 284.0 742.7 C 288.9 739.2 291.5 735.5 295.1 730.8 C 298.6 726.0 302.4 721.0 305.2 714.2 C 307.9 707.5 310.5 700.8 311.6 690.3 C 312.7 679.9 311.6 658.2 311.6 651.7  M 311.6 650.8 C 308.9 648.2 300.7 638.9 295.1 635.2 C 289.4 631.5 287.1 628.8 277.6 628.8 C 268.1 628.8 246.5 633.4 238.1 635.2 C 229.7 637.0 231.6 637.2 227.0 639.8 C 222.5 642.4 213.3 649.0 210.5 650.8  M 312.5 651.7 C 315.9 653.6 328.3 658.6 332.8 662.8 C 337.2 666.9 337.4 671.0 339.2 676.6 C 341.0 682.1 343.0 692.6 343.8 695.9  M 170.1 473.4 C 163.3 474.8 139.0 479.2 129.6 481.7 C 120.3 484.1 120.0 484.6 114.0 488.1 C 108.0 491.6 99.6 497.9 93.8 502.8 C 87.9 507.7 84.3 510.9 79.1 517.5 C 73.8 524.1 66.6 534.7 62.5 542.3 C 58.4 550.0 56.2 556.4 54.2 563.5 C 52.2 570.5 51.2 577.1 50.6 584.6 C 49.9 592.1 50.3 603.6 50.6 608.5 C 50.9 613.4 52.1 613.1 52.4 614.0  M 377.8 391.6 C 376.9 390.2 375.5 386.8 372.3 383.3 C 369.1 379.8 364.6 375.0 358.5 370.4 C 352.4 365.9 345.0 360.3 335.5 355.7 C 326.0 351.1 315.0 346.5 301.5 342.9 C 288.0 339.2 269.5 337.4 254.6 333.7 C 239.8 330.0 222.9 325.1 212.3 320.8 C 201.8 316.5 197.3 312.8 191.2 307.9 C 185.1 303.0 180.0 298.1 175.6 291.4 C 171.1 284.7 166.7 274.1 164.5 267.5 C 162.4 260.9 162.7 257.8 162.7 251.9 C 162.7 245.9 163.0 238.7 164.5 231.6 C 166.1 224.6 169.4 215.3 171.9 209.6 C 174.3 203.9 175.4 202.4 179.2 197.6 C 183.1 192.9 189.4 185.7 194.9 181.1 C 200.4 176.5 205.8 173.4 212.3 170.1 C 218.9 166.7 230.7 162.4 234.4 160.9  M 236.2 98.4 C 239.5 99.3 245.7 102.3 255.5 103.9 C 265.4 105.4 288.5 106.9 295.1 107.5  M 296.0 107.5 C 303.5 112.8 324.8 128.2 341.0 138.8 C 357.3 149.4 382.4 163.5 393.4 171.0 C 404.5 178.5 404.2 180.2 407.2 183.8 C 410.3 187.5 410.7 187.8 411.8 193.0 C 412.9 198.2 415.2 209.6 413.7 215.1 C 412.1 220.6 404.5 224.3 402.6 226.1  M 401.7 227.0 L 386.1 226.1  M 385.2 226.1 C 383.8 227.5 387.5 232.0 376.9 234.4 C 366.3 236.9 334.1 239.8 321.7 240.8 C 309.3 241.9 308.7 241.3 302.4 240.8 C 296.1 240.4 290.8 240.2 284.0 238.1 C 277.3 235.9 265.7 229.7 262.0 228.0  M 334.6 175.6 C 335.8 177.7 338.7 184.3 342.0 188.4 C 345.2 192.6 349.5 197.0 353.9 200.4 C 358.3 203.8 363.4 204.5 368.6 208.7 C 373.8 212.8 382.4 222.5 385.2 225.2  M 402.6 228.0 C 406.5 230.1 418.2 237.3 425.6 240.8 C 433.0 244.4 442.1 246.5 446.7 249.1 C 451.3 251.7 452.4 253.1 453.2 256.5 C 453.9 259.8 451.6 267.2 451.3 269.3  M 451.3 270.3 C 452.9 271.8 458.7 275.9 460.5 279.4 C 462.4 283.0 462.1 289.4 462.4 291.4  M 450.4 270.3 C 447.8 272.7 442.0 281.0 434.8 285.0 C 427.6 288.9 411.8 292.6 407.2 294.2  M 296.0 106.6 C 296.5 106.2 298.3 105.1 298.8 103.9 C 299.2 102.6 300.0 104.6 298.8 99.3 C 297.5 93.9 296.5 83.7 291.4 71.7 C 286.3 59.8 273.3 37.8 268.4 27.6 C 263.5 17.3 263.1 13.0 262.0 10.1  M 149.8 111.2 C 149.1 110.0 147.5 106.5 145.2 103.9 C 142.9 101.3 141.7 98.7 136.0 95.6 C 130.4 92.5 117.4 87.6 111.2 85.5 C 105.1 83.3 108.0 83.5 99.3 82.7 C 90.5 82.0 65.6 81.2 58.8 80.9";

const T = { drawStart: 0.7, drawEnd: 4.2, coolEnd: 5.5, word: 4.75, lift: 6.2 };

export default function SignatureIntro() {
  const ti = useTranslations("Intro");
  const [gone, setGone] = useState(false);
  const [lifting, setLifting] = useState(false);

  const bgRef = useRef<HTMLCanvasElement>(null);
  const fgRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const hotRef = useRef<SVGPathElement>(null);
  const goldRef = useRef<SVGPathElement>(null);
  const sparkRef = useRef<SVGCircleElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const colRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("mori-intro-seen") === "1";
    } catch {}
    if (reduced || seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem("mori-intro-seen", "1");
    } catch {}

    const glow = glowRef.current;
    const hot = hotRef.current;
    const gold = goldRef.current;
    const spark = sparkRef.current;
    const svg = svgRef.current;
    const bg = bgRef.current;
    const fg = fgRef.current;
    if (!glow || !hot || !gold || !spark || !svg || !bg || !fg) return;

    const VBH = 755;
    const L = glow.getTotalLength();
    const embers: {
      x: number; y: number; r: number; vy: number; vx: number; ph: number; depth: number;
    }[] = [];
    const sparks: {
      x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number; r: number;
    }[] = [];
    const rafs: number[] = [];

    const ctxOf = (cv: HTMLCanvasElement) => {
      const ctx = cv.getContext("2d")!;
      const ro = () => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const r = cv.getBoundingClientRect();
        (cv as HTMLCanvasElement & { _w: number; _h: number })._w = Math.max(1, r.width);
        (cv as HTMLCanvasElement & { _w: number; _h: number })._h = Math.max(1, r.height);
        cv.width = Math.max(1, r.width) * dpr;
        cv.height = Math.max(1, r.height) * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      ro();
      window.addEventListener("resize", ro);
      return { ctx, ro };
    };
    const bgC = ctxOf(bg);
    const fgC = ctxOf(fg);
    const wOf = (cv: HTMLCanvasElement) => (cv as HTMLCanvasElement & { _w: number })._w;
    const hOf = (cv: HTMLCanvasElement) => (cv as HTMLCanvasElement & { _h: number })._h;

    const ss = (a: number, b: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const setDash = (off: number) => {
      [glow, hot, gold].forEach((p) => {
        p.style.strokeDasharray = String(L);
        p.style.strokeDashoffset = String(off);
      });
    };

    const drawEmbers = () => {
      const ctx = bgC.ctx;
      const W = wOf(bg), H = hOf(bg);
      ctx.clearRect(0, 0, W, H);
      const br = 0.8 + 0.2 * Math.sin(performance.now() * 0.0011);
      const base = ctx.createRadialGradient(W / 2, H * 1.05, 4, W / 2, H * 1.05, H * 0.95);
      base.addColorStop(0, "rgba(255,120,45," + 0.32 * br + ")");
      base.addColorStop(0.4, "rgba(184,53,15," + 0.16 * br + ")");
      base.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, W, H);
      while (embers.length < 130) {
        const depth = Math.random();
        embers.push({
          x: Math.random() * W, y: H + 10 + Math.random() * 40, depth,
          r: (1 + depth * 3) * (0.8 + Math.random() * 0.7),
          vy: -(0.25 + depth * 0.9) * (0.7 + Math.random() * 0.6),
          vx: (Math.random() * 2 - 1) * 0.3, ph: Math.random() * 6.28,
        });
      }
      ctx.globalCompositeOperation = "lighter";
      const now = performance.now();
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.vx += Math.sin(e.y * 0.01 + e.ph) * 0.004 * e.depth;
        e.x += e.vx; e.y += e.vy;
        if (e.y < -20) { embers.splice(i, 1); continue; }
        const tw = 0.55 + 0.45 * Math.sin(now * 0.005 + e.ph);
        const a = (0.15 + e.depth * 0.5) * tw;
        const rad = e.r * (2.2 + (1 - e.depth) * 1.5);
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, rad);
        g.addColorStop(0, "rgba(255,210,150," + a + ")");
        g.addColorStop(0.5, "rgba(255,138,54," + a * 0.5 + ")");
        g.addColorStop(1, "rgba(230,83,28,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(e.x, e.y, rad, 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const emitSparks = (pt: DOMPoint) => {
      const sr = svg.getBoundingClientRect(), fr = fg.getBoundingClientRect();
      const scale = sr.height / VBH;
      const drawW = (svg.viewBox.baseVal.width || 478) * scale;
      const offX = sr.left + (sr.width - drawW) / 2;
      const px = offX + pt.x * scale - fr.left;
      const py = sr.top + pt.y * scale - fr.top;
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (Math.random() * 2 - 1) * 1.5;
        const sp = 1.5 + Math.random() * 4.5;
        sparks.push({
          x: px, y: py, px, py,
          vx: Math.cos(ang) * sp + (Math.random() * 2 - 1),
          vy: Math.sin(ang) * sp - Math.random() * 1.5,
          life: 0, max: 24 + Math.random() * 30, r: 0.6 + Math.random() * 1.4,
        });
      }
    };
    const drawSparks = () => {
      const ctx = fgC.ctx;
      ctx.clearRect(0, 0, wOf(fg), hOf(fg));
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++; s.px = s.x; s.py = s.y;
        s.vy += 0.12; s.vx *= 0.99; s.x += s.vx; s.y += s.vy;
        const t = s.life / s.max;
        if (t >= 1) { sparks.splice(i, 1); continue; }
        const a = 1 - t;
        ctx.strokeStyle = "rgba(255," + (200 - Math.floor(t * 60)) + "," + (120 - Math.floor(t * 80)) + "," + a * 0.9 + ")";
        ctx.lineWidth = s.r; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3);
        g.addColorStop(0, "rgba(255,245,220," + a + ")");
        g.addColorStop(1, "rgba(255,150,60,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 3, 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const playWord = () => {
      const w = wordRef.current;
      if (!w) return;
      w.style.opacity = "1";
      w.querySelectorAll("[data-w]").forEach((el, i) => {
        (el as HTMLElement).animate(
          [
            { opacity: 0, transform: "translateY(0.5em)", filter: "blur(8px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
          ],
          { duration: 850, delay: i * 110, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
        );
      });
    };

    setDash(L);
    const t0 = performance.now();
    let bloomed = false, wordPlayed = false, liftStarted = false;

    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      drawEmbers();
      const prog = ss(T.drawStart, T.drawEnd, t);
      setDash(L * (1 - prog));
      const drawing = t >= T.drawStart && t < T.drawEnd;
      const hotA = t < T.drawEnd ? Math.min(1, ss(T.drawStart, T.drawStart + 0.3, t)) : 1 - ss(T.drawEnd, T.coolEnd, t);
      const goldA = ss(T.drawEnd - 0.2, T.coolEnd, t);
      hot.style.opacity = hotA.toFixed(3);
      glow.style.opacity = (hotA * 0.85).toFixed(3);
      gold.style.opacity = goldA.toFixed(3);
      if (drawing) {
        const pt = glow.getPointAtLength(L * prog);
        spark.setAttribute("cx", String(pt.x));
        spark.setAttribute("cy", String(pt.y));
        spark.style.opacity = (0.7 + 0.3 * Math.sin(t * 40)).toFixed(2);
        emitSparks(pt);
      } else {
        spark.style.opacity = (1 - ss(T.drawEnd, T.drawEnd + 0.25, t)).toFixed(2);
      }
      if (!bloomed && t >= T.drawEnd) {
        bloomed = true;
        bloomRef.current?.animate(
          [
            { opacity: 0, transform: "translate(-50%,-50%) scale(.2)" },
            { opacity: 0.9, transform: "translate(-50%,-50%) scale(1)", offset: 0.3 },
            { opacity: 0, transform: "translate(-50%,-50%) scale(1.5)" },
          ],
          { duration: 900, easing: "ease-out", fill: "forwards" }
        );
        colRef.current?.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-3%)" }],
          { duration: 1400, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" }
        );
      }
      if (!wordPlayed && t >= T.word) { wordPlayed = true; playWord(); }
      drawSparks();
      if (!liftStarted && t >= T.lift) { liftStarted = true; lift(); return; }
      rafs.push(requestAnimationFrame(loop));
    };

    let liftTimer = 0;
    const lift = () => {
      setLifting(true);
      liftTimer = window.setTimeout(() => setGone(true), 1100);
    };
    const skip = () => {
      if (liftStarted) return;
      liftStarted = true;
      lift();
    };
    // expose skip via closure for the handlers below
    skipRef.current = skip;

    rafs.push(requestAnimationFrame(loop));

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onSkip, { passive: true });
    window.addEventListener("touchstart", onSkip, { passive: true });
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") skipRef.current?.();
    }
    function onSkip() {
      skipRef.current?.();
    }

    return () => {
      rafs.forEach((id) => cancelAnimationFrame(id));
      window.removeEventListener("resize", bgC.ro);
      window.removeEventListener("resize", fgC.ro);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onSkip);
      window.removeEventListener("touchstart", onSkip);
      clearTimeout(liftTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      onPointerDown={() => skipRef.current?.()}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100000,
        overflow: "hidden",
        background: "radial-gradient(130% 90% at 50% 118%,#3a160a 0%,#1a0a06 42%,#0a0605 72%,#070504 100%)",
        transform: lifting ? "translateY(-100%)" : "translateY(0)",
        opacity: lifting ? 0 : 1,
        transition: "transform 1s cubic-bezier(.7,0,.3,1), opacity 1s ease",
      }}
    >
      <canvas ref={bgRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }} />

      <div
        ref={colRef}
        style={{
          position: "absolute", inset: 0, zIndex: 3, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 0, padding: "40px 24px", willChange: "transform",
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 478 755"
          role="img"
          aria-label="Mori Yaki"
          style={{ height: "clamp(260px,44vh,460px)", width: "auto", overflow: "visible", display: "block" }}
        >
          <defs>
            <linearGradient id="sigHot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff6e0" />
              <stop offset="0.35" stopColor="#ffd27a" />
              <stop offset="0.7" stopColor="#ff8a36" />
              <stop offset="1" stopColor="#d23c10" />
            </linearGradient>
            <linearGradient id="sigGold" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="300" y2="755" spreadMethod="reflect">
              <stop offset="0" stopColor="#9c7330" />
              <stop offset="0.42" stopColor="#c79a46" />
              <stop offset="0.5" stopColor="#f6e09a" />
              <stop offset="0.58" stopColor="#c79a46" />
              <stop offset="1" stopColor="#8a6526" />
              <animateTransform attributeName="gradientTransform" type="translate" from="-320 0" to="320 0" dur="4.5s" repeatCount="indefinite" />
            </linearGradient>
            <filter id="sigGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path ref={glowRef} d={DRAGON_D} fill="none" stroke="url(#sigHot)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" filter="url(#sigGlow)" opacity="0" />
          <path ref={hotRef} d={DRAGON_D} fill="none" stroke="url(#sigHot)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
          <path ref={goldRef} d={DRAGON_D} fill="none" stroke="url(#sigGold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
          <circle ref={sparkRef} r="9" fill="#fff7e6" filter="url(#sigGlow)" opacity="0" />
        </svg>

        <div ref={wordRef} style={{ marginTop: "clamp(18px,3vh,34px)", textAlign: "center", opacity: 0 }}>
          <div
            data-w
            style={{
              fontFamily: "var(--font-jp), serif", fontWeight: 600, fontSize: "clamp(.95rem,1.6vw,1.2rem)",
              letterSpacing: ".5em", textIndent: ".5em", color: "transparent",
              background: "linear-gradient(110deg,#9c7330,#e3c66f 50%,#9c7330)", backgroundSize: "220% 100%",
              WebkitBackgroundClip: "text", backgroundClip: "text",
            }}
          >
            森焼き
          </div>
          <div
            style={{
              fontFamily: "var(--font-display), serif", fontWeight: 300, fontSize: "clamp(2.6rem,7vw,5rem)",
              lineHeight: 1, letterSpacing: "-.02em", marginTop: ".5rem", color: "#efe7da",
            }}
          >
            <span data-w>Mori </span>
            <em
              data-w
              style={{
                fontStyle: "italic", color: "transparent",
                background: "linear-gradient(110deg,#9c7330,#c79a46 38%,#f6e09a 50%,#c79a46 62%,#9c7330)",
                backgroundSize: "230% 100%", WebkitBackgroundClip: "text", backgroundClip: "text",
              }}
            >
              Yaki
            </em>
          </div>
          <div data-w style={{ width: 64, height: 1, background: "linear-gradient(90deg,transparent,#c79a46,transparent)", margin: "1.1rem auto .9rem" }} />
          <div data-w style={{ fontSize: ".66rem", letterSpacing: ".4em", textTransform: "uppercase", color: "#9d8f80" }}>
            炭火 · Ateşin sessiz ustası
          </div>
        </div>
      </div>

      <canvas ref={fgRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 4, pointerEvents: "none" }} />

      <div
        ref={bloomRef}
        style={{
          position: "absolute", left: "50%", top: "46%", width: "42vh", height: "42vh",
          transform: "translate(-50%,-50%) scale(.2)", borderRadius: "50%",
          background: "radial-gradient(circle,rgba(255,224,160,.5),rgba(255,138,54,.18) 40%,transparent 68%)",
          opacity: 0, zIndex: 3, pointerEvents: "none", mixBlendMode: "screen",
        }}
      />

      <div style={{ position: "absolute", inset: 0, zIndex: 6, pointerEvents: "none", background: "radial-gradient(120% 100% at 50% 50%,transparent 52%,rgba(0,0,0,.55) 100%)" }} />

      <button
        type="button"
        onClick={() => skipRef.current?.()}
        style={{
          position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 7,
          background: "rgba(12,8,7,.5)", backdropFilter: "blur(8px)", border: "1px solid rgba(157,143,128,.35)",
          color: "#cdbfb0", font: "inherit", fontSize: ".66rem", letterSpacing: ".2em", textTransform: "uppercase",
          padding: ".6rem 1.2rem", cursor: "pointer", borderRadius: 2,
        }}
      >
        {ti("skip")}
      </button>
    </div>
  );
}
