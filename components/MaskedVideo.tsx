"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

/**
 * Full-width "wow" statement: the fire clip flows INSIDE the letters of
 * MORI YAKI, everything outside the letters stays sumi. Done with an inline
 * SVG mask (white rect reveals sumi, black <text> punches holes to the video).
 * Reduced motion shows the fire poster still instead of the clip. A real
 * (sr-only) heading carries the text for accessibility and SEO.
 */
export default function MaskedVideo() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reduced) return;
    videoRef.current?.play().catch(() => {});
  }, [reduced]);

  return (
    <section
      aria-label="Mori Yaki"
      className="relative w-full overflow-hidden bg-sumi"
      style={{ height: "clamp(360px, 56vh, 640px)" }}
    >
      <h2 className="sr-only">Mori Yaki</h2>

      {/* The fire clip, full-bleed behind the mask. */}
      {reduced ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/assets/video/tiles/fire.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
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

      {/* Sumi overlay with the wordmark punched out, so the clip only shows
          through the letters. */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 300"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <mask id="mori-mask">
            {/* Oversized so the sumi cover always fills the section even when
                `meet` letterboxes the viewBox; the text punches the letters. */}
            <rect x="-1000" y="-1000" width="3000" height="2300" fill="white" />
            <text
              x="500"
              y="152"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="var(--font-display)"
              fontWeight="600"
              fontStyle="italic"
              fontSize="150"
              textLength="760"
              lengthAdjust="spacingAndGlyphs"
              fill="black"
            >
              MORI YAKI
            </text>
          </mask>
        </defs>
        <rect
          x="-1000"
          y="-1000"
          width="3000"
          height="2300"
          fill="#0d0a09"
          mask="url(#mori-mask)"
        />
      </svg>

      {/* Caption under the statement. */}
      <p className="absolute inset-x-0 bottom-7 text-center text-[0.7rem] uppercase tracking-[0.34em] text-ash">
        {t("tag")}
      </p>
    </section>
  );
}
