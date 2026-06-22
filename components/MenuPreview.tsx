import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { Link } from "@/i18n/navigation";
import MenuBelt from "./MenuBelt";
import { menuColumns, robataRows, pick, type Dish } from "@/lib/content";
import type { Locale } from "@/i18n/routing";

function DishRow({ dish, locale }: { dish: Dish; locale: Locale }) {
  return (
    <div className={`dish${dish.sig ? " sig" : ""}`}>
      <span className="nm">{dish.name}</span>
      <span className="ds">{pick(dish.desc, locale)}</span>
    </div>
  );
}

export default function MenuPreview({ locale }: { locale: Locale }) {
  const t = useTranslations("Menu");
  const col = menuColumns;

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

        <MenuBelt />

        <div className="menu-grid">
          <Reveal className="menu-col" as="div">
            <h4>
              <span>{t("c1")}</span> <span className="jp">{col[0].jp}</span>
            </h4>
            {col[0].dishes.map((d) => (
              <DishRow key={d.name} dish={d} locale={locale} />
            ))}
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>{t("c2")}</span> <span className="jp">{col[1].jp}</span>
            </h4>
            {col[1].dishes.map((d) => (
              <DishRow key={d.name} dish={d} locale={locale} />
            ))}
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4 style={{ gridColumn: "1/-1" }}>
              <span>{t("c3")}</span> <span className="jp">炭火串</span>
            </h4>
            <div className="robata-rows">
              {robataRows.map((r) => (
                <div className="rrow" key={r.catKey}>
                  <span className="cat">{t(r.catKey)}</span>
                  <span className="items">{r.items}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>{t("c4")}</span> <span className="jp">{col[2].jp}</span>
            </h4>
            {col[2].dishes.map((d) => (
              <DishRow key={d.name} dish={d} locale={locale} />
            ))}
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>{t("c5")}</span> <span className="jp">{col[3].jp}</span>
            </h4>
            {col[3].dishes.map((d) => (
              <DishRow key={d.name} dish={d} locale={locale} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
