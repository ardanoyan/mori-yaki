import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import MenuBelt from "@/components/MenuBelt";
import { fullMenu, pick, type MenuItem } from "@/lib/content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Menu" });
  return {
    title: `${t("eyebrow")} · Mori Yaki`,
    description: t("pageLead"),
    alternates: {
      canonical: locale === "tr" ? "/menu" : `/${locale}/menu`,
      languages: { tr: "/menu", en: "/en/menu", "x-default": "/menu" },
    },
  };
}

function Item({ item, locale }: { item: MenuItem; locale: Locale }) {
  return (
    <li className={`m-item${item.sig ? " sig" : ""}`}>
      <span className="m-nm">{item.name}</span>
      <span className="m-pr">{item.price}</span>
      {item.desc && <span className="m-ds">{pick(item.desc, locale)}</span>}
    </li>
  );
}

export default async function MenuPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Menu" });
  const c = await getTranslations({ locale, namespace: "Common" });

  return (
    <section className="band" style={{ paddingTop: "clamp(120px,16vh,200px)" }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">参</span>
          <span>{t("eyebrow")}</span>
        </div>
        <MaskText>
          <h1 className="h2">{t("pageTitle")}</h1>
        </MaskText>
        <p className="lead">{t("pageLead")}</p>

        <MenuBelt />

        <p className="menu-pricenote">{t("priceNote")}</p>

        <div className="mfull">
          {fullMenu.map((cat) => (
            <Reveal key={cat.id} className="mcat" as="div">
              <div className="m-cathead">
                <h2>{pick(cat.title, locale)}</h2>
                <span className="jp">{cat.jp}</span>
              </div>
              <p className="m-catnote">{pick(cat.note, locale)}</p>

              {cat.items && (
                <ul className="m-list">
                  {cat.items.map((d) => (
                    <Item key={d.name} item={d} locale={locale} />
                  ))}
                </ul>
              )}

              {cat.groups &&
                cat.groups.map((g) => (
                  <div className="m-group" key={g.title.en}>
                    <h3 className="m-sub">{pick(g.title, locale)}</h3>
                    <ul className="m-list">
                      {g.items.map((d) => (
                        <Item key={d.name} item={d} locale={locale} />
                      ))}
                    </ul>
                  </div>
                ))}
            </Reveal>
          ))}
        </div>

        <Link href="/" className="ghost-link mt-12 inline-flex">
          <span aria-hidden="true">←</span> {c("backHome")}
        </Link>
      </div>
    </section>
  );
}
