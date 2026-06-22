'use client';

/**
 * BirdPanel
 * Antika altin folyo cennet kusu, bordo zemin uzerinde sus
 * lu altin kose ve cerceveyle. Marka referansi: altin kus kitap kapagi.
 * Folyo parilti supuruyor (reduced-motion'da statik). "the list" uyeligi,
 * kapanis ani ya da alinti blogu icin. design-refs/mori-tasarim-kiti.html.
 *
 *   <BirdPanel caption="her dal, ocagin sessiz tarafi" />
 */

import { motion, useReducedMotion } from 'motion/react';

const GOLD = '#d8b779';
const GOLD_DEEP = '#9a7536';

const SCROLL_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cg fill='none' stroke='%23e3c884' stroke-width='1'%3E%3Cpath d='M20 40 q20 -20 40 0 q20 20 40 0'/%3E%3Cpath d='M30 110 q18 18 38 0'/%3E%3Ccircle cx='120' cy='130' r='10'/%3E%3C/g%3E%3C/svg%3E\")";

const CORNER_D = 'M2 30 C2 12 12 2 30 2 M10 30 C10 18 18 10 30 10 M2 30 q6 0 6 8';
const corners = [
  { k: 'tl', top: 14, left: 14, transform: 'none' },
  { k: 'tr', top: 14, right: 14, transform: 'scaleX(-1)' },
  { k: 'bl', bottom: 14, left: 14, transform: 'scaleY(-1)' },
  { k: 'br', bottom: 14, right: 14, transform: 'scale(-1,-1)' },
] as const;

type Props = { caption?: string; className?: string };

export default function BirdPanel({ caption, className }: Props) {
  const reduced = useReducedMotion();

  return (
    <div className={className} style={{ padding: 'clamp(60px,9vh,110px) 0' }}>
      <div
        style={{
          position: 'relative',
          maxWidth: 560,
          margin: '0 auto',
          aspectRatio: '4 / 5',
          borderRadius: 3,
          overflow: 'hidden',
          background:
            'radial-gradient(120% 100% at 50% 30%,#9a2a23,var(--maroon,#7c211d) 55%,var(--maroon-2,#591513))',
          boxShadow: '0 30px 70px -28px rgba(0,0,0,.55)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.1,
            mixBlendMode: 'screen',
            backgroundImage: SCROLL_BG,
          }}
        />
        <div style={{ position: 'absolute', inset: 14, border: '1px solid rgba(227,200,132,.4)' }} />

        {corners.map((c) => (
          <svg
            key={c.k}
            viewBox="0 0 54 54"
            style={{
              position: 'absolute',
              width: 54,
              height: 54,
              top: (c as { top?: number }).top,
              left: (c as { left?: number }).left,
              right: (c as { right?: number }).right,
              bottom: (c as { bottom?: number }).bottom,
              transform: c.transform,
              stroke: 'var(--gold-bright,#e3c884)',
              strokeWidth: 1.4,
              fill: 'none',
              opacity: 0.85,
            }}
          >
            <path d={CORNER_D} />
          </svg>
        ))}

        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
          <svg
            viewBox="0 0 300 360"
            role="img"
            aria-label="Altin cennet kusu"
            style={{ width: '62%', height: 'auto', overflow: 'visible', filter: 'drop-shadow(0 1px 0 rgba(0,0,0,.3))' }}
          >
            <g fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
              <path d="M54 252 C120 248 190 238 238 214" strokeWidth="2.4" />
              <path d="M210 224 l14 -7 M196 230 l12 -6" strokeWidth="1.4" />
              <path d="M238 214 C252 190 258 168 254 146" strokeWidth="2" />
              <path d="M254 158 q16 -7 22 -22 M250 142 q15 -6 20 -20 M248 176 q16 -5 22 -18" strokeWidth="1.4" />
            </g>
            <g fill={GOLD} stroke="none">
              <path d="M276 136 q9 -3 12 -11 q-10 0 -15 7 z" />
              <path d="M270 120 q9 -3 12 -11 q-10 0 -15 7 z" />
            </g>
            <path
              d="M132 208 C120 200 120 184 134 176 C146 169 160 170 170 158 C176 150 182 146 190 148 C196 150 197 158 191 162 C183 167 172 168 164 178 C156 188 150 198 146 206 C142 212 137 212 132 208 Z"
              fill="#d3b074"
              stroke={GOLD_DEEP}
              strokeWidth="1.3"
            />
            <circle cx="184" cy="153" r="2.2" fill="#5a1410" />
            <path d="M190 150 l16 -4 -13 9 Z" fill="#c8a25c" />
            <path d="M180 146 c-2 -12 2 -20 12 -25 c-3 9 -1 16 4 21" fill="none" stroke={GOLD} strokeWidth="1.6" />
            <path d="M138 184 C150 182 160 184 168 192" fill="none" stroke={GOLD_DEEP} strokeWidth="1.1" opacity="0.7" />
            <g fill="none" strokeLinecap="round">
              <path d="M140 204 C150 250 158 296 156 340" stroke={GOLD} strokeWidth="3" />
              <path d="M146 206 C162 246 180 288 196 332" stroke={GOLD} strokeWidth="2.4" />
              <path d="M135 206 C140 252 140 300 132 342" stroke="#d3b074" strokeWidth="2.1" />
              <path d="M144 204 C158 242 176 276 196 306" stroke="#c8a25c" strokeWidth="1.5" />
              <path d="M138 206 C146 250 150 296 148 338" stroke="#c8a25c" strokeWidth="1.2" opacity="0.8" />
            </g>
            <g stroke="#c8a25c" strokeWidth="0.9" opacity="0.7" fill="none" strokeLinecap="round">
              <path d="M154 252 l10 -7 M158 276 l11 -7 M160 300 l12 -7 M158 322 l12 -8" />
              <path d="M150 252 l-9 -6 M148 278 l-9 -6 M146 302 l-9 -6 M146 324 l-9 -6" />
              <path d="M176 282 l9 -8 M186 304 l9 -8" />
            </g>
            <g stroke={GOLD_DEEP} strokeWidth="1.3" fill="none" strokeLinecap="round">
              <path d="M140 206 l-3 10 M146 208 l1 10" />
            </g>
          </svg>
        </div>

        {!reduced && (
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              mixBlendMode: 'overlay',
              background:
                'linear-gradient(115deg,transparent 38%,rgba(255,245,210,.5) 50%,transparent 62%)',
              backgroundSize: '280% 100%',
            }}
            initial={{ backgroundPosition: '160% 0' }}
            animate={{ backgroundPosition: ['160% 0', '-60% 0'] }}
            transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
          />
        )}
      </div>

      {caption && (
        <p
          style={{
            textAlign: 'center',
            marginTop: '1.8rem',
            fontFamily: 'var(--font-display, serif)',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'var(--ink-soft,#8a5247)',
            fontSize: '1.05rem',
          }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
