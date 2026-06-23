"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { useTranslations } from "next-intl";
import MagneticButton from "./motion/MagneticButton";

const DELAY = 1.4; // start after the intro loader lifts
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const content: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: DELAY + 0.3 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};
const mosaic: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: DELAY } },
};
const tileVar: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  show: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 1.1, ease: EASE },
  },
};

type Tile = {
  key: string;
  /** CSS grid-area: rowStart / colStart / rowEnd / colEnd in a 6x6 grid. */
  area: string;
  tone: "warm" | "cool" | "neutral";
  depth: number;
};

const TILES: Tile[] = [
  { key: "fire", area: "2 / 1 / 5 / 3", tone: "warm", depth: 0.22 },
  { key: "grill", area: "1 / 3 / 3 / 5", tone: "warm", depth: 0.46 },
  { key: "pour", area: "1 / 5 / 4 / 7", tone: "cool", depth: 0.12 },
  { key: "lamp", area: "4 / 3 / 6 / 4", tone: "warm", depth: 0.6 },
  { key: "dessert", area: "4 / 4 / 7 / 6", tone: "neutral", depth: 0.3 },
  { key: "dining", area: "5 / 1 / 7 / 3", tone: "neutral", depth: 0.5 },
];

const TONE_FALLBACK: Record<Tile["tone"], string> = {
  warm: "radial-gradient(120% 90% at 60% 20%, rgba(230,83,28,.32), rgba(184,53,15,.12) 45%, #140d0a)",
  cool: "radial-gradient(120% 90% at 60% 20%, rgba(77,140,134,.28), rgba(20,16,14,.6) 50%, #11100f)",
  neutral: "linear-gradient(160deg, #1a1310, #0f0b09)",
};

function HeroClip({
  tile,
  reduced,
  y,
}: {
  tile: Tile;
  reduced: boolean | null;
  y: MotionValue<number>;
}) {
  const base = `/assets/video/tiles/${tile.key}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    // Safari throttles multi-video autoplay; nudge again once data is in.
    v.addEventListener("loadeddata", tryPlay);
    return () => v.removeEventListener("loadeddata", tryPlay);
  }, [reduced]);

  return (
    <motion.div
      variants={reduced ? undefined : tileVar}
      style={{ gridArea: tile.area, ...(reduced ? {} : { y }) }}
      className="overflow-hidden rounded-[3px]"
    >
      <div
        className="relative h-full w-full"
        style={{ background: TONE_FALLBACK[tile.tone] }}
      >
        {/* Poster still is the always-visible base so a tile is never black. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!reduced && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={`${base}.jpg`}
            onPlaying={() => setPlaying(true)}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            style={{ opacity: playing ? 1 : 0 }}
          >
            <source src={`${base}.webm`} type="video/webm" />
            <source src={`${base}.mp4`} type="video/mp4" />
          </video>
        )}
      </div>
    </motion.div>
  );
}

export default function HeroVideo() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [mobilePlaying, setMobilePlaying] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const v = mobileVideoRef.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener("loadeddata", tryPlay);
    return () => v.removeEventListener("loadeddata", tryPlay);
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Depth parallax: one transform per tile (fixed count, hook-safe order).
  const yFire = useTransform(scrollYProgress, [0, 1], [0, TILES[0].depth * 220]);
  const yGrill = useTransform(scrollYProgress, [0, 1], [0, TILES[1].depth * 220]);
  const yPour = useTransform(scrollYProgress, [0, 1], [0, TILES[2].depth * 220]);
  const yLamp = useTransform(scrollYProgress, [0, 1], [0, TILES[3].depth * 220]);
  const yDessert = useTransform(scrollYProgress, [0, 1], [0, TILES[4].depth * 220]);
  const yDining = useTransform(scrollYProgress, [0, 1], [0, TILES[5].depth * 220]);
  const tileY = [yFire, yGrill, yPour, yLamp, yDessert, yDining];

  // Wordmark drifts up, scales down, fades as the hero leaves.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse parallax: shift the whole mosaic a few px toward the cursor.
  // Fine-pointer desktop only; inert under reduced motion.
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 55, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 55, damping: 18 });
  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || !window.matchMedia("(pointer:fine)").matches) return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    mxRaw.set(((e.clientX - r.left) / r.width - 0.5) * -16);
    myRaw.set(((e.clientY - r.top) / r.height - 0.5) * -16);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center"
    >
      {/* Mosaic (desktop) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden gap-2 p-2 md:grid"
        style={{
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: "repeat(6, 1fr)",
          ...(reduced ? {} : { x: mx, y: my, scale: 1.04 }),
        }}
        variants={reduced ? undefined : mosaic}
        initial={reduced ? false : "hidden"}
        animate="show"
      >
        {TILES.map((tile, i) => (
          <HeroClip key={tile.key} tile={tile} reduced={reduced} y={tileY[i]} />
        ))}
      </motion.div>

      {/* Single cover clip (mobile) */}
      <div className="absolute inset-0 -z-10 md:hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: TONE_FALLBACK.warm }}
        />
        {/* Poster still is the always-visible base so the hero is never black. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/video/tiles/fire.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!reduced && (
          <video
            ref={mobileVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/video/tiles/fire.jpg"
            onPlaying={() => setMobilePlaying(true)}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            style={{ opacity: mobilePlaying ? 1 : 0 }}
          >
            <source src="/assets/video/tiles/fire.webm" type="video/webm" />
            <source src="/assets/video/tiles/fire.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* Legibility scrim: darken the mosaic and pool sumi behind the text. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(62% 52% at 50% 50%, rgba(13,10,9,.72), rgba(13,10,9,.42) 55%, rgba(13,10,9,.26))",
        }}
      />

      <motion.div
        style={
          reduced
            ? undefined
            : { y: contentY, scale: contentScale, opacity: contentOpacity }
        }
        variants={content}
        initial={reduced ? false : "hidden"}
        animate="show"
      >
        <motion.div
          variants={item}
          className="mb-8 inline-flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.32em] text-washi/80"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-ember-bright" />
          {t("eyebrow")}
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-ember-bright" />
        </motion.div>

        <motion.h1 variants={item} className="wordmark text-glow">
          Mori <em>Yaki</em>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 font-display text-xl italic text-washi md:text-3xl"
        >
          {t("tag")}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="/#rezervasyon">{t("cta1")} 火</MagneticButton>
          <a href="#menu" className="ghost-link">
            {t("cta2")} <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: DELAY + 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.62rem] uppercase tracking-[0.3em] text-washi/60"
        aria-hidden="true"
      >
        {t("scroll")}
        <span
          className="h-9 w-px"
          style={{
            background: "linear-gradient(var(--ember-bright),transparent)",
            animation: reduced ? "none" : "drop 2s ease-in-out infinite",
          }}
        />
      </motion.div>
    </section>
  );
}
