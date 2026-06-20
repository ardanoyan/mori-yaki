import Image, { type StaticImageData } from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";

import counterFlowers from "@/public/assets/gallery/interior-counter-flowers.jpeg";
import torii from "@/public/assets/gallery/interior-torii-curtain.jpeg";
import brandedChairs from "@/public/assets/gallery/interior-branded-chairs.jpg";
import anthurium from "@/public/assets/gallery/interior-anthurium-table.jpg";
import counterForest from "@/public/assets/gallery/interior-counter-forest-window.jpeg";
import warmFlowers from "@/public/assets/gallery/interior-warm-flowers.jpg";
import tablesGreenery from "@/public/assets/gallery/interior-tables-greenery.jpg";
import counterSetting from "@/public/assets/gallery/interior-counter-setting.jpg";
import diningWide from "@/public/assets/gallery/interior-dining-room-wide.jpeg";
import dragonRoll from "@/public/assets/dishes/dish-dragon-roll.jpg";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import baklava from "@/public/assets/dishes/dish-walnut-baklava.jpg";
import nigiri from "@/public/assets/dishes/dish-seared-tuna-nigiri.jpeg";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: `${t("galeriEyebrow")} · Mori Yaki` };
}

// Mixed interiors + dishes for an editorial masonry rhythm.
const shots: { src: StaticImageData; alt: string }[] = [
  { src: counterFlowers, alt: "Mori Yaki" },
  { src: dragonRoll, alt: "Mori Roll" },
  { src: brandedChairs, alt: "Mori Yaki" },
  { src: torii, alt: "Mori Yaki" },
  { src: skewers, alt: "Robata" },
  { src: anthurium, alt: "Mori Yaki" },
  { src: counterForest, alt: "Mori Yaki" },
  { src: baklava, alt: "Mori Yaki" },
  { src: warmFlowers, alt: "Mori Yaki" },
  { src: counterSetting, alt: "Mori Yaki" },
  { src: nigiri, alt: "Nigiri" },
  { src: tablesGreenery, alt: "Mori Yaki" },
  { src: diningWide, alt: "Mori Yaki" },
];

export default async function GaleriPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages" });

  return (
    <section className="band" style={{ paddingTop: "clamp(140px,18vh,220px)" }}>
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">館</span>
          <span>{t("galeriEyebrow")}</span>
        </Reveal>
        <MaskText>
          <h1 className="h2" style={{ maxWidth: "14ch" }}>
            {t("galeriTitle")}
          </h1>
        </MaskText>
        <Reveal className="lead" as="div">
          {t("galeriNote")}
        </Reveal>

        <div className="mt-[clamp(40px,6vh,72px)] [column-gap:clamp(8px,1.4vw,16px)] [columns:1] sm:[columns:2] lg:[columns:3]">
          {shots.map((s, i) => (
            <Reveal
              key={i}
              as="div"
              delay={(i % 3) * 0.06}
              className="mb-[clamp(8px,1.4vw,16px)] break-inside-avoid"
            >
              <figure className="group relative overflow-hidden rounded-sm border border-line">
                <Image
                  src={s.src}
                  alt={s.alt}
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  style={{ filter: "saturate(0.94) brightness(0.86)" }}
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
