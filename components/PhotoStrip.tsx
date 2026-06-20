"use client";

import Image, { type StaticImageData } from "next/image";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import counterFlowers from "@/public/assets/gallery/interior-counter-flowers.jpeg";
import brandedChairs from "@/public/assets/gallery/interior-branded-chairs.jpg";
import torii from "@/public/assets/gallery/interior-torii-curtain.jpeg";
import dragonRoll from "@/public/assets/dishes/dish-dragon-roll.jpg";
import anthurium from "@/public/assets/gallery/interior-anthurium-table.jpg";
import counterForest from "@/public/assets/gallery/interior-counter-forest-window.jpeg";
import baklava from "@/public/assets/dishes/dish-walnut-baklava.jpg";
import warmFlowers from "@/public/assets/gallery/interior-warm-flowers.jpg";
import nigiri from "@/public/assets/dishes/dish-seared-tuna-nigiri.jpeg";
import tablesGreenery from "@/public/assets/gallery/interior-tables-greenery.jpg";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";

const photos: StaticImageData[] = [
  counterFlowers,
  dragonRoll,
  brandedChairs,
  torii,
  baklava,
  anthurium,
  skewers,
  counterForest,
  nigiri,
  warmFlowers,
  tablesGreenery,
];

/**
 * Full-bleed, auto-scrolling film strip of the space and dishes, woven into
 * the home flow (not a separate gallery). Pauses on hover; under reduced
 * motion it becomes a normal horizontal-scroll row.
 */
export default function PhotoStrip() {
  const reduced = useReducedMotion();
  const t = useTranslations("Atmosphere");
  const set = [...photos, ...photos];

  return (
    <section
      className="band overflow-hidden"
      style={{ paddingBlock: "clamp(56px,9vh,110px)" }}
      aria-label={t("eyebrow")}
    >
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">館</span>
          <span>{t("eyebrow")}</span>
        </div>
      </div>

      <div className="group relative mt-8 w-full overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-sumi to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-sumi to-transparent" />
        <div
          className={`flex w-max gap-3 ${reduced ? "overflow-x-auto" : ""}`}
          style={
            reduced
              ? undefined
              : {
                  animation: "scrollx 70s linear infinite",
                  willChange: "transform",
                }
          }
          onMouseEnter={(e) => {
            if (!reduced) e.currentTarget.style.animationPlayState = "paused";
          }}
          onMouseLeave={(e) => {
            if (!reduced) e.currentTarget.style.animationPlayState = "running";
          }}
        >
          {set.map((src, i) => (
            <figure
              key={i}
              className="relative aspect-[3/4] h-[clamp(220px,32vh,360px)] shrink-0 overflow-hidden rounded-sm border border-line"
            >
              <Image
                src={src}
                alt=""
                placeholder="blur"
                sizes="320px"
                className="h-full w-full object-cover"
                style={{ filter: "saturate(0.94) brightness(0.86)" }}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
