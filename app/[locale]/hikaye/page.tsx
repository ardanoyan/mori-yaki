import Image, { type StaticImageData } from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import Drift from "@/components/motion/Drift";
import MagneticButton from "@/components/motion/MagneticButton";
import DragonFire from "@/components/motion/DragonFire";
import DragonDraw from "@/components/motion/DragonDraw";
import FireSea from "@/components/FireSea";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import nigiri from "@/public/assets/dishes/dish-seared-tuna-nigiri.jpeg";
import counterForest from "@/public/assets/gallery/interior-counter-forest-window.jpeg";
import counterFlowers from "@/public/assets/gallery/interior-counter-flowers.jpeg";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return { title: t("storyTitle"), description: t("storyDescription") };
}

export default async function HikayePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Story" });

  const sections: {
    n: string;
    kanji: string;
    kicker: string;
    title: string;
    body: string;
    img: StaticImageData;
    flip?: boolean;
  }[] = [
    { n: "壱", kanji: "炭", kicker: t("s1Kicker"), title: t("s1Title"), body: t("s1Body"), img: skewers },
    { n: "弐", kanji: "火", kicker: t("s2Kicker"), title: t("s2Title"), body: t("s2Body"), img: counterForest, flip: true },
    { n: "参", kanji: "海", kicker: t("s3Kicker"), title: t("s3Title"), body: t("s3Body"), img: nigiri },
    { n: "肆", kanji: "手", kicker: t("s4Kicker"), title: t("s4Title"), body: t("s4Body"), img: counterFlowers, flip: true },
  ];

  return (
    <>
      {/* Editorial hero: one giant heading moment, the gold dragon watching
          over it, slow rhythm. */}
      <section
        className="relative overflow-hidden"
        style={{ paddingTop: "clamp(150px,20vh,240px)", paddingBottom: "clamp(56px,10vh,120px)" }}
      >
        {/* One strong moment: the dragon, made of fire. */}
        <div className="pointer-events-none absolute -right-[12%] top-[6%] w-[min(440px,56vw)] opacity-90 md:-right-[2%]">
          <DragonFire />
        </div>
        <div className="wrap relative">
          <Reveal className="eyebrow">
            <span className="num">物</span>
            <span>{t("eyebrow")}</span>
          </Reveal>
          <MaskText>
            <h1 className="h2" style={{ maxWidth: "15ch" }}>
              {t("title")}
            </h1>
          </MaskText>
          <Reveal className="lead" as="div">
            {t("lead")}
          </Reveal>
        </div>
      </section>

      {sections.map((s) => (
        <section
          key={s.n}
          className="wrap"
          style={{ paddingBlock: "clamp(48px,9vh,120px)" }}
        >
          <div
            className={`grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2 ${
              s.flip ? "md:[&>figure]:order-2" : ""
            }`}
          >
            <figure className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line">
              <Image
                src={s.img}
                alt={s.kicker}
                fill
                placeholder="blur"
                sizes="(max-width: 880px) 100vw, 50vw"
                className="object-cover"
                style={{ filter: "saturate(0.94) brightness(0.84)" }}
              />
              <Drift
                className="pointer-events-none absolute -top-2 right-2 font-jp leading-none text-ember/25"
                dir={s.flip ? 1 : -1}
                amount={40}
              >
                <span style={{ fontSize: "clamp(5rem,11vw,9rem)" }}>{s.kanji}</span>
              </Drift>
            </figure>

            <div>
              <Reveal className="eyebrow">
                <span className="num">{s.n}</span>
                <span>{s.kicker}</span>
              </Reveal>
              <Reveal>
                <MaskText>
                  <h2 className="h2" style={{ fontSize: "clamp(1.7rem,3.6vw,2.8rem)" }}>
                    {s.title}
                  </h2>
                </MaskText>
              </Reveal>
              <Reveal className="lead" as="div">
                {s.body}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* Ateş ve deniz: pinned scroll transform from fire to sea. */}
      <FireSea />

      {/* Closing moment + reservation, dragon rising behind it. */}
      <section
        className="relative overflow-hidden"
        style={{ paddingTop: "clamp(40px,6vh,80px)", paddingBottom: "clamp(96px,16vh,180px)" }}
      >
        <div className="wrap relative border-t border-line pt-[clamp(40px,7vh,80px)]">
          <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <MaskText>
                <p
                  className="font-display italic text-washi"
                  style={{ fontSize: "clamp(1.8rem,5vw,3.4rem)", fontWeight: 300 }}
                >
                  {t("closing")}
                </p>
              </MaskText>
              <Reveal className="mt-9" as="div">
                <MagneticButton href="/#rezervasyon">{t("cta")} 火</MagneticButton>
              </Reveal>
            </div>
            {/* The dragon drawn in a single line. */}
            <DragonDraw className="mx-auto w-[min(220px,60vw)]" />
          </div>
        </div>
      </section>
    </>
  );
}
