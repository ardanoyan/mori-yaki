'use client';

/**
 * DragonSeal
 * Altin ejderha mum muhru. Marka referansi: bordo + altin ejderha amblem.
 * Bir gorunume girince "basilir" (stamp). Footer imzasi / "onay" anı icin.
 * Ported from design-refs/mori-tasarim-kiti.html.
 *
 *   <DragonSeal caption="炉端 · 焼 · sariyer" />
 *
 * src: seffaf altin ejderha gorseli (varsayilan public/assets/brand/dragon.png).
 * Gorsel zaten altinsa filter'i kaldirabilirsin.
 */

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = { caption?: string; src?: string; className?: string };

export default function DragonSeal({
  caption,
  src = '/assets/brand/dragon.png',
  className,
}: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const on = reduced ? true : inView;

  return (
    <div ref={ref} className={className} style={{ textAlign: 'center', padding: 'clamp(60px,10vh,120px) 0' }}>
      <motion.div
        initial={reduced ? false : { scale: 1.5, rotate: -8, opacity: 0 }}
        animate={on ? { scale: [1.5, 0.92, 1], rotate: -8, opacity: [0, 1, 1] } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          position: 'relative',
          width: 'clamp(150px,20vw,210px)',
          aspectRatio: '1',
          margin: '0 auto',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 38% 32%,#a8302a,#8a221d 60%,#6d1916)',
          boxShadow:
            '0 14px 30px -10px rgba(0,0,0,.5), inset 0 2px 6px rgba(255,200,160,.18), inset 0 -6px 14px rgba(40,8,6,.5)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 10,
            borderRadius: '50%',
            border: '1px dashed rgba(227,200,132,.45)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="Mori Yaki"
          style={{
            width: '60%',
            height: 'auto',
            filter:
              'sepia(.7) saturate(2.4) hue-rotate(-6deg) brightness(1.12) drop-shadow(0 1px 1px rgba(40,8,6,.6))',
          }}
        />
      </motion.div>

      {caption && (
        <p
          style={{
            marginTop: '1.6rem',
            fontFamily: '"Jost", var(--font-geometric), var(--font-body), sans-serif',
            fontSize: '.66rem',
            letterSpacing: '.34em',
            textTransform: 'uppercase',
            color: 'var(--ink-soft,#8a5247)',
          }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
