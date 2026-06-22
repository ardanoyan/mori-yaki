"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import robata from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import sushi from "@/public/assets/dishes/dish-dragon-roll.jpg";

/**
 * Pinned "ateş ve deniz" scroll transform: as the tall section scrolls, the
 * scene crosses from warm ember (fire / robata) to cool sea (sushi). Driven by
 * Lenis-backed useScroll + useTransform, opacity/transform only (no canvas, to
 * respect the concurrent-canvas budget). Ported from mori-ates-deniz.html.
 * Under reduced motion it renders a static split of both sides.
 */
export default function FireSea() {
  const t = useTranslations("FireSea");
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const coolBg = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const fireKanji = useTransform(scrollYProgress, [0, 0.7], [0.16, 0]);
  const seaKanji = useTransform(scrollYProgress, [0.3, 1], [0, 0.16]);
  const fireKanjiY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const seaKanjiY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const warmDish = useTransform(scrollYProgress, [0.12, 0.55], [1, 0]);
  const coolDish = useTransform(scrollYProgress, [0.45, 0.88], [0, 1]);
  const fireCopy = useTransform(scrollYProgress, [0.3, 0.48], [1, 0]);
  const seaCopy = useTransform(scrollYProgress, [0.52, 0.7], [0, 1]);
  const wickH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (reduced) {
    return (
      <section className="band">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="eyebrow">
              <span className="num">火</span>
              <span>{t("fireKicker")}</span>
            </div>
            <h2 className="h2">{t("fireTitle")}</h2>
            <p className="lead">{t("fireSub")}</p>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "var(--sea-bright)" }}>
              <span className="num">海</span>
              <span>{t("seaKicker")}</span>
            </div>
            <h2 className="h2">{t("seaTitle")}</h2>
            <p className="lead">{t("seaSub")}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative" style={{ height: "220vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Background crossfade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 60% at 50% 112%, rgba(255,138,61,.3), transparent 60%), linear-gradient(180deg, #1a0d07 28%, rgba(230,83,28,.18) 100%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: coolBg,
            background:
              "radial-gradient(90% 60% at 50% 106%, rgba(118,181,174,.26), transparent 60%), linear-gradient(180deg, #07171a 28%, rgba(77,140,134,.18) 100%)",
          }}
        />

        {/* Drifting kanji */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute font-jp text-ember"
          style={{ opacity: fireKanji, y: fireKanjiY, fontSize: "clamp(14rem,40vw,34rem)", lineHeight: 1 }}
        >
          火
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute font-jp text-sea"
          style={{ opacity: seaKanji, y: seaKanjiY, fontSize: "clamp(14rem,40vw,34rem)", lineHeight: 1 }}
        >
          海
        </motion.span>

        {/* Side wick */}
        <div className="absolute left-[clamp(16px,4vw,56px)] top-1/2 h-[46vh] w-[3px] -translate-y-1/2 overflow-hidden rounded bg-line">
          <motion.div
            className="absolute bottom-0 left-0 w-full"
            style={{ height: wickH, background: "linear-gradient(180deg, var(--ember-bright), var(--sea-bright))" }}
          />
        </div>

        {/* Center dish crossfade */}
        <div className="relative z-[2] flex flex-col items-center text-center">
          <div className="relative h-[clamp(180px,30vh,300px)] w-[clamp(180px,30vh,300px)]">
            <motion.div style={{ opacity: warmDish }} className="absolute inset-0 overflow-hidden rounded-full border border-line">
              <Image src={robata} alt="" fill sizes="300px" className="object-cover" style={{ filter: "saturate(1) brightness(.92)" }} />
            </motion.div>
            <motion.div style={{ opacity: coolDish }} className="absolute inset-0 overflow-hidden rounded-full border border-line">
              <Image src={sushi} alt="" fill sizes="300px" className="object-cover" style={{ filter: "saturate(1) brightness(.92)" }} />
            </motion.div>
          </div>

          {/* Copy crossfade */}
          <div className="relative mt-9 h-[clamp(120px,18vh,170px)] w-[min(90vw,40ch)]">
            <motion.div style={{ opacity: fireCopy }} className="absolute inset-x-0 top-0">
              <div className="eyebrow justify-center">
                <span>{t("fireKicker")}</span>
              </div>
              <h2 className="h2">{t("fireTitle")}</h2>
              <p className="lead mx-auto" style={{ textAlign: "center" }}>{t("fireSub")}</p>
            </motion.div>
            <motion.div style={{ opacity: seaCopy }} className="absolute inset-x-0 top-0">
              <div className="eyebrow justify-center" style={{ color: "var(--sea-bright)" }}>
                <span>{t("seaKicker")}</span>
              </div>
              <h2 className="h2">{t("seaTitle")}</h2>
              <p className="lead mx-auto" style={{ textAlign: "center" }}>{t("seaSub")}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
