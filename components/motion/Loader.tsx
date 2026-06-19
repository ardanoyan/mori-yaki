"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Intro loader: 森焼 seal + ember wipe, lifts after ~1.35s.
 * Fully skipped under reduced motion (renders nothing).
 */
export default function Loader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setShow(false), 1350);
    return () => clearTimeout(t);
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center gap-6 bg-sumi"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            y: { duration: 1, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.6, delay: 0.5 },
          }}
        >
          <motion.div
            className="font-jp text-washi"
            style={{ fontSize: "clamp(3rem,9vw,6rem)", letterSpacing: "0.1em" }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            森焼
          </motion.div>
          <motion.div
            className="h-px"
            style={{
              background:
                "linear-gradient(90deg,transparent,var(--ember-bright),transparent)",
            }}
            initial={{ width: 0 }}
            animate={{ width: "min(220px,50vw)" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="text-[0.62rem] uppercase tracking-[0.4em] text-ash"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Mori Yaki
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
