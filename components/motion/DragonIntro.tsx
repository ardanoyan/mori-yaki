"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import DragonFire from "./DragonFire";
import EmberGrill from "./EmberGrill";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SEEN_KEY = "mori-intro-seen";

/**
 * Igniting-dragon entrance. Sumi overlay with faint coals; the gold dragon
 * silhouette catches fire and burns (DragonFire), the 森焼 / MORI YAKI wordmark
 * resolves, then the scene lifts to reveal the hero. Plays once per session
 * (sessionStorage), skippable (click / scroll / key / Esc), fully skipped under
 * reduced motion (returns null), scroll locked while shown.
 */
export default function DragonIntro() {
  const t = useTranslations("Intro");
  const [show, setShow] = useState(false);
  const [lift, setLift] = useState(false);
  const lifted = useRef(false);

  useLayoutEffect(() => {
    const seen = sessionStorage.getItem(SEEN_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Hydration-safe: server + first client paint render null; this flips it
    // on before paint only when the intro should actually play.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen && !reduced) setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    const timer = setTimeout(() => setLift(true), 3000);
    const skip = () => setLift(true);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  const finish = () => {
    if (!lift || lifted.current) return;
    lifted.current = true;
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

      {/* The dragon catches fire and burns. */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <DragonFire className="w-[min(260px,52vw)]" />
      </motion.div>

      {/* Wordmark resolves under it. */}
      <motion.div
        className="relative z-[2] mt-6 flex flex-col items-center gap-3"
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
