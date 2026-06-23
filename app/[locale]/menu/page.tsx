import { Jost } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/motion/Reveal";
import { fullMenu, pick, type MenuItem } from "@/lib/content";
import styles from "./menu.module.css";

const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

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
    <div className={styles.item}>
      <div className={styles.ih}>
        <span className={styles.nm}>
          {item.name}
          {item.sig && <span className={styles.jp}>火</span>}
        </span>
        <span className={styles.lead} aria-hidden="true" />
        <span className={styles.pr}>{item.price}</span>
      </div>
      {item.desc && <p className={styles.ds}>{pick(item.desc, locale)}</p>}
    </div>
  );
}

export default async function MenuPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Menu" });
  const c = await getTranslations({ locale, namespace: "Common" });
  const h = await getTranslations({ locale, namespace: "Hero" });

  return (
    <div className={`${styles.page} ${jost.variable}`}>
      {/* woven coral cover */}
      <section className={styles.cover}>
        <div className={styles.weave} aria-hidden="true" />
        <div className={styles.coverIn}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/dragon-gold.svg"
            alt=""
            className={styles.dragon}
          />
          <div className={styles.word}>
            <span>Mori</span>
            <span>Yaki</span>
          </div>
          <div className={styles.coverSub}>炭火 · Ocakbaşı · 寿司</div>
        </div>
        <div className={styles.scrollcue}>{h("scroll")}</div>
        <div className={styles.coverFade} aria-hidden="true" />
      </section>

      <div className={styles.wrap}>
        <header className={styles.mhead}>
          <div className={styles.eyebrow}>
            <span className={styles.k}>参</span>
            {t("eyebrow")}
          </div>
          <h1>{t("pageTitle")}</h1>
          <p className={styles.tag}>{t("pageLead")}</p>
        </header>

        <nav className={styles.index} aria-label={t("eyebrow")}>
          {fullMenu.map((cat) => (
            <a key={cat.id} href={`#cat-${cat.id}`}>
              {pick(cat.title, locale)}
            </a>
          ))}
        </nav>

        {fullMenu.map((cat) => (
          <Reveal key={cat.id} className={styles.cat} as="div">
            <section id={`cat-${cat.id}`}>
              <span className={styles.catKanji} aria-hidden="true">
                {cat.jp}
              </span>
              <div className={styles.catHead}>
                <span className={styles.catKj}>{cat.jp}</span>
                <h2>{pick(cat.title, locale)}</h2>
                <p className={styles.catSub}>{pick(cat.note, locale)}</p>
                <svg className={styles.brush} viewBox="0 0 120 14" aria-hidden="true">
                  <path
                    d="M2 8 C24 2 40 12 60 7 C80 2 98 11 118 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className={styles.items}>
                {cat.items?.map((d) => (
                  <Item key={d.name} item={d} locale={locale} />
                ))}
                {cat.groups?.map((g) => (
                  <div className={styles.subcat} key={g.title.en}>
                    <h3>{pick(g.title, locale)}</h3>
                    {g.items.map((d) => (
                      <Item key={d.name} item={d} locale={locale} />
                    ))}
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ))}

        <div className={styles.close}>
          <svg className={styles.tulip} viewBox="0 0 40 56" aria-hidden="true">
            <path
              d="M20 54 C20 40 20 30 20 22 M20 22 C12 18 8 10 9 2 C15 4 19 9 20 16 C21 9 25 4 31 2 C32 10 28 18 20 22 Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
          <div className={styles.seal}>炉端 · 焼 · Sarıyer</div>
          <p className={styles.note}>{t("closeNote")}</p>
          <Link href="/" className={styles.homeLink}>
            ← {c("backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
