import Image from "next/image";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { signatureItems, pick } from "@/lib/content";
import type { Locale } from "@/i18n/routing";

export default function SignatureGrid({ locale }: { locale: Locale }) {
  const t = useTranslations("Signature");
  return (
    <section className="band" id="imza">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">弐</span>
          <span>{t("eyebrow")}</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2 className="h2">{t("title")}</h2>
          </MaskText>
        </Reveal>

        <Reveal className="sig-grid" as="div">
          {signatureItems.map((d, i) => (
            <article className="tile" key={`${d.name}-${i}`}>
              <Image
                src={d.img}
                alt={pick(d.alt, locale)}
                fill
                placeholder="blur"
                sizes="(max-width: 520px) 100vw, (max-width: 880px) 50vw, 33vw"
              />
              <div className="meta">
                <span className="jp">{d.kanji}</span>
                <span className="nm">{d.name}</span>
                <span className="ds">{pick(d.desc, locale)}</span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
