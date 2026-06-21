"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import dragon from "@/public/assets/brand/dragon.png";
import EmberGrill from "./EmberGrill";
import { EMBER } from "./ember";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SEEN_KEY = "mori-intro-seen";
// Mouth position as a fraction of the dragon box (snout, upper-right).
const MOUTH = { x: 0.72, y: 0.3 };
const PALETTE = [EMBER.core, EMBER.bright, EMBER.ember];

/**
 * Igniting-dragon entrance. Sumi overlay with faint coals, the gold dragon
 * appears, an ember-breath jet bursts from its mouth, the 森焼 / MORI YAKI
 * wordmark resolves, then the whole scene lifts to reveal the hero.
 * Plays once per session (sessionStorage), skippable (click / scroll / key /
 * Esc), and fully skipped under reduced motion. Replaces the old Loader.
 */
export default function DragonIntro() {
  const t = useTranslations("Intro");
  const [show, setShow] = useState(false);
  const [ignited, setIgnited] = useState(false);
  const [lift, setLift] = useState(false);
  const dragonBox = useRef<HTMLDivElement>(null);
  const breathRef = useRef<HTMLCanvasElement>(null);

  // Decide before paint: skip for reduced-motion or already-seen this session.
  useLayoutEffect(() => {
    const seen = sessionStorage.getItem(SEEN_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Hydration-safe: server + first client paint both render null; this flips
    // it on before paint only when the intro should actually play.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen && !reduced) setShow(true);
  }, []);

  // Timeline + skip handlers + scroll lock.
  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => setIgnited(true), 650);
    const t2 = setTimeout(() => setLift(true), 2700);
    const skip = () => setLift(true);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  // Ember-breath jet from the dragon's mouth (canvas, additive).
  useEffect(() => {
    if (!show || !ignited) return;
    const cv = breathRef.current;
    const box = dragonBox.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(cv.clientWidth * dpr);
    cv.height = Math.round(cv.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    type P = { x: number; y: number; vx: number; vy: number; life: number; dec: number; s: number; c: readonly number[] };
    const parts: P[] = [];
    let raf = 0;
    let intensity = 0;
    let alive = true;

    const emitter = () => {
      const r = box.getBoundingClientRect();
      const c = cv.getBoundingClientRect();
      return { x: r.left - c.left + r.width * MOUTH.x, y: r.top - c.top + r.height * MOUTH.y };
    };

    const loop = () => {
      if (!alive) return;
      intensity = Math.min(1, intensity + 0.04);
      const e = emitter();
      const n = Math.round(6 * intensity);
      for (let i = 0; i < n; i++) {
        const ang = (Math.random() - 0.5) * 0.7;
        const sp = 1.4 + Math.random() * 3.2;
        parts.push({
          x: e.x + (Math.random() - 0.5) * 8,
          y: e.y + (Math.random() - 0.5) * 8,
          vx: Math.cos(ang) * sp + 0.6,
          vy: Math.sin(ang) * sp - 0.5,
          life: 1,
          dec: 0.012 + Math.random() * 0.02,
          s: 1.2 + Math.random() * 2.6,
          c: PALETTE[(Math.random() * PALETTE.length) | 0],
        });
      }
      ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const q = parts[i];
        q.x += q.vx;
        q.y += q.vy;
        q.vy -= 0.01;
        q.vx *= 0.99;
        q.life -= q.dec;
        if (q.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        const a = Math.max(0, q.life);
        const s = q.s * (0.6 + (1 - q.life) * 0.9);
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, s * 2.4);
        g.addColorStop(0, `rgba(${q.c[0]},${q.c[1]},${q.c[2]},${a})`);
        g.addColorStop(1, `rgba(${q.c[0]},${q.c[1]},${q.c[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(q.x, q.y, s * 2.4, 0, 6.28);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [show, ignited]);

  const finish = () => {
    if (!lift) return;
    sessionStorage.setItem(SEEN_KEY, "1");
    document.documentElement.style.overflow = "";
    setShow(false);
  };

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center overflow-hidden bg-sumi"
      initial={{ y: 0 }}
      animate={lift ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1, ease: EASE }}
      onAnimationComplete={finish}
    >
      <EmberGrill density={0.5} height="34%" />

      {/* Dragon + breath */}
      <motion.div
        ref={dragonBox}
        className="relative"
        style={{ width: "min(280px, 56vw)" }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Image
          src={dragon}
          alt=""
          priority
          sizes="280px"
          className="h-auto w-full"
          style={{ filter: "drop-shadow(0 8px 40px rgba(230,83,28,.35))" }}
        />
        {/* Mouth glow that flares on ignite */}
        <motion.div
          className="pointer-events-none absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${MOUTH.x * 100}%`,
            top: `${MOUTH.y * 100}%`,
            background:
              "radial-gradient(circle, rgba(255,224,170,.9), rgba(255,138,61,.4) 45%, transparent 72%)",
            mixBlendMode: "screen",
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={ignited ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      </motion.div>
      <canvas
        ref={breathRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* Wordmark resolve */}
      <motion.div
        className="relative z-[2] mt-8 flex flex-col items-center gap-3"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { delayChildren: 0.9, staggerChildren: 0.12 } } }}
      >
        <motion.span
          className="font-jp text-3xl text-ember-bright"
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
        >
          森焼
        </motion.span>
        <motion.span
          className="text-sm font-semibold uppercase tracking-[0.42em] text-washi"
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
        >
          Mori Yaki
        </motion.span>
      </motion.div>

      <button
        type="button"
        onClick={() => setLift(true)}
        className="absolute bottom-7 right-7 z-[3] text-[0.66rem] uppercase tracking-[0.28em] text-ash transition-colors hover:text-washi"
      >
        {t("skip")}
      </button>
    </motion.div>
  );
}
