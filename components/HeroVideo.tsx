"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import MagneticButton from "./motion/MagneticButton";

const DELAY = 1.4; // start after the intro loader lifts
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: DELAY } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

/**
 * Asymmetric mosaic of muted looping clips behind the wordmark, with sumi
 * showing through the gaps (editorial lines). Warm tiles = fire/grill,
 * cool = pour, neutral = space/dessert. Mobile shows a single cover clip.
 * `depth` drives scroll parallax (added in a later pass).
 */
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

function HeroClip({ tile, reduced }: { tile: Tile; reduced: boolean | null }) {
  const base = `/assets/video/tiles/${tile.key}`;
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[3px]"
      style={{ background: TONE_FALLBACK[tile.tone] }}
    >
      {reduced ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${base}.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={`${base}.jpg`}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export default function HeroVideo() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reduced) return;
    mobileVideoRef.current?.play().catch(() => {});
  }, [reduced]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center"
    >
      {/* Mosaic (desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden gap-2 p-2 md:grid"
        style={{
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: "repeat(6, 1fr)",
        }}
      >
        {TILES.map((tile) => (
          <div key={tile.key} style={{ gridArea: tile.area }}>
            <HeroClip tile={tile} reduced={reduced} />
          </div>
        ))}
      </div>

      {/* Single cover clip (mobile) */}
      <div className="absolute inset-0 -z-10 md:hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: TONE_FALLBACK.warm }}
        />
        {reduced ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/video/tiles/fire.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            ref={mobileVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/video/tiles/fire.jpg"
            className="absolute inset-0 h-full w-full object-cover"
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
        variants={container}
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
        variants={item}
        initial={reduced ? false : "hidden"}
        animate="show"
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
