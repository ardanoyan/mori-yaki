"use client";

import Image from "next/image";
import { useFireField } from "./useFireField";
import dragon from "@/public/assets/brand/dragon.png";

/**
 * The dragon silhouette filled with rising fire: the dragon.png alpha is used
 * as a CSS mask over (a) a static ember gradient and (b) a useFireField canvas
 * (Doom fire, screen blend) so flames only show inside the dragon shape. Under
 * reduced motion the canvas is dropped and the static ember fill remains.
 * Reuses the shared useFireField hook (no new fire logic).
 */
export default function DragonFire({ className = "" }: { className?: string }) {
  // Square fire field to match the square dragon asset; small buffer, CSS-scaled.
  const { ref, reduced } = useFireField({ width: 200, ratio: 1 });

  const mask: React.CSSProperties = {
    WebkitMaskImage: `url(${dragon.src})`,
    maskImage: `url(${dragon.src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };

  return (
    <div
      aria-hidden="true"
      className={`relative ${className}`}
      style={{ aspectRatio: `${dragon.width} / ${dragon.height}` }}
    >
      {/* Faint gold dragon base so the form reads even before flames. */}
      <Image
        src={dragon}
        alt=""
        fill
        priority
        sizes="320px"
        className="object-contain opacity-25"
      />
      {/* Ember fill, clipped to the dragon (static reduced-motion fallback). */}
      <div
        className="absolute inset-0"
        style={{
          ...mask,
          background:
            "radial-gradient(120% 110% at 50% 105%, rgba(255,138,61,.95), rgba(230,83,28,.55) 42%, rgba(184,53,15,.18) 70%, transparent 85%)",
        }}
      />
      {/* Doom fire, clipped to the dragon, screen-blended. */}
      {!reduced && (
        <canvas
          ref={ref}
          className="absolute inset-0 h-full w-full"
          style={{ ...mask, mixBlendMode: "screen" }}
        />
      )}
    </div>
  );
}
