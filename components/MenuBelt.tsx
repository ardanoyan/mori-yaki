"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import EmberGrill from "./motion/EmberGrill";
import { signatureItems, pick } from "@/lib/content";
import type { Locale } from "@/i18n/routing";

/**
 * The menu's one "ocakbaşı" moment: signature dishes drift right-to-left over
 * a live coal bed (shared EmberGrill). CSS marquee, pauses on hover; the hovered
 * plate lifts and warms. Dishes come from lib/content (no new data). Under
 * reduced motion the belt is a static row and the grill is just its ember glow.
 */
export default function MenuBelt() {
  const locale = useLocale() as Locale;
  const plates = [...signatureItems, ...signatureItems];

  return (
    <div className="relative mt-[clamp(40px,6vh,72px)] overflow-hidden rounded-sm border border-line">
      <div className="relative h-[clamp(220px,30vh,320px)]">
        <EmberGrill density={0.8} height="46%" />
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-sumi-2 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-sumi-2 to-transparent" />

        <div className="belt-track absolute inset-0 z-[2] flex items-center gap-[clamp(20px,3vw,44px)] px-10">
          {plates.map((d, i) => (
            <figure key={i} className="belt-plate group/p shrink-0 text-center">
              <div className="relative mx-auto h-[clamp(96px,12vw,140px)] w-[clamp(96px,12vw,140px)] overflow-hidden rounded-full border border-line shadow-[0_14px_36px_-12px_rgba(0,0,0,.7)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/p:-translate-y-2">
                <Image
                  src={d.img}
                  alt={pick(d.alt, locale)}
                  fill
                  sizes="140px"
                  className="object-cover transition-[filter] duration-500 group-hover/p:brightness-110"
                  style={{ filter: "saturate(0.96) brightness(0.9)" }}
                />
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/p:opacity-100"
                  style={{ boxShadow: "inset 0 -24px 40px -10px rgba(230,83,28,.6)" }}
                />
              </div>
              <span className="mt-3 block font-jp text-sm text-ember-bright">{d.kanji}</span>
              <span className="block font-display text-[0.95rem] text-washi">{d.name}</span>
              <span className="block text-[0.72rem] text-ash">{pick(d.desc, locale)}</span>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
