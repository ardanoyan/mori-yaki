"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { useTranslations } from "next-intl";
import MagneticButton from "./motion/MagneticButton";

const DELAY = 1.5; // start after the intro loader lifts
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: DELAY } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

export default function HeroVideo() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const layerY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute -inset-[8%]"
          style={reduced ? undefined : { y: layerY }}
        >
          <div className="hero-fallback" />
          {/* Real hero video drops in here when the client provides it:
              <video autoPlay muted loop playsInline poster="/assets/poster.jpg">
                <source src="/assets/mori-hero.webm" type="video/webm" />
                <source src="/assets/mori-hero.mp4" type="video/mp4" />
              </video> */}
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 80% at 50% 40%,transparent 30%,rgba(13,10,9,.55) 80%)",
          }}
        />
      </div>

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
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

        <motion.h1 variants={item} className="wordmark">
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
