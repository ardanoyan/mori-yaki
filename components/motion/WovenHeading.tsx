'use client';

/**
 * WovenHeading
 * Mercan dokuma kumas uzerinde gomme (debossed) bolum basligi. Marka referansi:
 * coral woven MORI YAKI. Bir gorunume girince yazi hafifce "basilir" (letter
 * spacing daralir + opacity). Ported from design-refs/mori-tasarim-kiti.html.
 *
 * Not: gomme yazi geometrik bir sans ister. Jost'u next/font ile yukleyip
 * --font-geometric olarak ver; yoksa --font-body (Manrope) fallback kullanilir.
 *
 *   <WovenHeading label="壱 · konsept" title="ates ve deniz" />
 */

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

const WEAVE =
  'linear-gradient(180deg,rgba(120,30,28,.10),transparent 16%,rgba(150,45,40,.08) 60%,transparent 84%),' +
  'repeating-linear-gradient(0deg,rgba(95,22,20,.15) 0 1px,rgba(210,110,100,.05) 1px 2px,transparent 2px 5px),' +
  'repeating-linear-gradient(90deg,rgba(255,235,228,.05) 0 1px,transparent 1px 3px),' +
  'radial-gradient(120% 90% at 50% 42%,#d2645c,var(--coral,#c8564e) 46%,var(--coral-deep,#a83f3a))';

type Props = { title: string; label?: string; className?: string };

export default function WovenHeading({ title, label, className }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const on = reduced ? true : inView;

  return (
    <section
      ref={ref}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: 'clamp(70px,12vh,130px) 0',
        background: WEAVE,
      }}
    >
      {label && (
        <span
          style={{
            fontFamily: '"Jost", var(--font-geometric), sans-serif',
            fontSize: '.66rem',
            letterSpacing: '.4em',
            textTransform: 'uppercase',
            color: '#f4d9d0',
            opacity: 0.8,
          }}
        >
          {label}
        </span>
      )}
      <motion.h2
        initial={reduced ? false : { opacity: 0, letterSpacing: '0.4em' }}
        animate={on ? { opacity: 1, letterSpacing: '0.16em' } : undefined}
        transition={{ duration: 0.9, ease: EASE }}
        style={{
          fontFamily: '"Jost", var(--font-geometric), var(--font-body), sans-serif',
          fontWeight: 400,
          fontSize: 'clamp(2rem,7vw,4.2rem)',
          marginTop: '1rem',
          color: '#b14a44',
          textShadow: '0 -1px 1px rgba(90,20,18,.55), 0 1.5px 1px rgba(255,210,200,.30)',
        }}
      >
        {title}
      </motion.h2>
    </section>
  );
}
