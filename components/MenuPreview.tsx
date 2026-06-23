import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { Link } from "@/i18n/navigation";
import { fullMenu, pick } from "@/lib/content";
import type { Locale } from "@/i18n/routing";

/**
 * Home teaser of the menu. Renders from the single `fullMenu` source without
 * prices; the full priced menu lives on /menu (linked here). Flat categories
 * become two-up columns; robata (grouped) spans the row.
 */
export default function MenuPreview({ locale }: { locale: Locale }) {
  const t = useTranslations("Menu");

  return (
    <section className="band" id="menu">
      <div className="wrap">
        <div className="menu-head">
          <div>
            <Reveal className="eyebrow">
              <span className="num">参</span>
              <span>{t("eyebrow")}</span>
            </Reveal>
            <Reveal>
              <MaskText>
                <h2 className="h2">{t("title")}</h2>
              </MaskText>
            </Reveal>
          </div>
          <Reveal as="span">
            <Link href="/menu" className="ghost-link">
              {t("cta")} <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>

        <div className="menu-grid">
          {fullMenu.map((cat) =>
            cat.groups ? (
              <Reveal key={cat.id} className="menu-col" as="div">
                <h4>
                  <span>{pick(cat.title, locale)}</span>
                  <span className="jp">{cat.jp}</span>
                </h4>
                <div className="robata-rows">
                  {cat.groups.map((g) => (
                    <div className="rrow" key={g.title.en}>
                      <span className="cat">{pick(g.title, locale)}</span>
                      <span className="items">
                        {g.items.map((i) => i.name).join(" · ")}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : (
              <Reveal key={cat.id} className="menu-col" as="div">
                <h4>
                  <span>{pick(cat.title, locale)}</span>
                  <span className="jp">{cat.jp}</span>
                </h4>
                {cat.items!.map((d) => (
                  <div className={`dish${d.sig ? " sig" : ""}`} key={d.name}>
                    <span className="nm">{d.name}</span>
                    {d.desc && <span className="ds">{pick(d.desc, locale)}</span>}
                  </div>
                ))}
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
