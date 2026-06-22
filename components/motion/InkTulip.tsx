'use client';

/**
 * InkTulip
 * Sumi-e lale, kraft kagit uzerinde kendini boyar: sap yukari uzar, yapraklar
 * acilir, cicek acar, sonra hafif esintiyle sallanir. Sicak yonun sessiz imza
 * motifi (literal alev yerine). Bir gorunume girince bir kez oynar.
 * Ported from design-refs/mori-lale.html.
 *
 * Kullanim:
 *   <InkTulip className="w-[clamp(200px,32vw,320px)]" />
 *   <InkTulip sway={false} />            // sadece boyanir, sallanmaz
 */

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

type InkTulipProps = {
  className?: string;
  /** Cicek actiktan sonra hafif sallanma. */
  sway?: boolean;
};

export default function InkTulip({ className, sway = true }: InkTulipProps) {
  const reduced = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const on = reduced ? true : inView;

  // Sway loop runs on the outer group after the paint-on settles.
  const swayAnim =
    sway && !reduced && on
      ? { rotate: [-1.4, 1.4, -1.4] }
      : { rotate: 0 };

  return (
    <svg
      ref={ref}
      viewBox="0 0 240 380"
      className={className}
      role="img"
      aria-label="Lale"
      style={{ overflow: 'visible', display: 'block', width: '100%', height: 'auto' }}
    >
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: '120px 360px' }}
        animate={swayAnim}
        transition={
          sway && !reduced
            ? { duration: 7, ease: 'easeInOut', repeat: Infinity, delay: 2.1 }
            : { duration: 0 }
        }
      >
        {/* stem + leaves rise bottom-up via clip */}
        <motion.g
          initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={on ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
          transition={{ duration: 1.7, ease: EASE }}
        >
          <path
            d="M116,360 C116,300 122,224 120,154 L126,154 C128,224 122,300 122,360 Z"
            fill="var(--stem, #b08a4a)"
          />
          <motion.path
            d="M120,266 C98,264 84,256 70,238 C72,252 80,262 66,272 C84,282 110,282 120,272 Z"
            fill="var(--leaf, #6f7536)"
            style={{ transformBox: 'fill-box', transformOrigin: '120px 268px' }}
            initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: -8 }}
            animate={on ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
          />
          <motion.path
            d="M122,252 C150,250 176,264 182,308 C160,300 132,286 122,260 Z"
            fill="var(--leaf-deep, #5f6730)"
            style={{ transformBox: 'fill-box', transformOrigin: '122px 250px' }}
            initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: 8 }}
            animate={on ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
          />
        </motion.g>

        {/* flower blooms last */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: '120px 150px' }}
          initial={reduced ? false : { opacity: 0, scale: 0.45 }}
          animate={on ? { opacity: 1, scale: [0.45, 1.06, 1] } : undefined}
          transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
        >
          <path
            d="M120,152 C103,152 96,132 97,113 L101,86 L109,106 L114,80 L120,102 L126,80 L131,106 L139,86 L143,113 C144,132 137,152 120,152 Z"
            fill="var(--tulip, #b5402f)"
          />
          <path
            d="M120,152 C103,152 96,132 97,113 L101,86 L109,106 L114,80 L120,102 L120,152 Z"
            fill="var(--tulip-deep, #9c3526)"
            opacity="0.55"
          />
          <path
            d="M120,148 C119,124 120,104 120,90"
            stroke="var(--paper-hi, #e6cba0)"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </motion.g>
      </motion.g>
    </svg>
  );
}
