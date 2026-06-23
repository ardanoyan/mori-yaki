import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import { locations, pickL } from "@/lib/locations";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Locations" });
  return {
    title: `${t("eyebrow")} · Mori Yaki`,
    description: t("lead"),
    alternates: {
      canonical: locale === "tr" ? "/lokasyonlar" : `/${locale}/lokasyonlar`,
      languages: { tr: "/lokasyonlar", en: "/en/lokasyonlar", "x-default": "/lokasyonlar" },
    },
  };
}

export default async function LocationsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Locations" });
  const b = await getTranslations({ locale, namespace: "Bar" });

  return (
    <section className="band" style={{ paddingTop: "clamp(120px,16vh,200px)" }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">地</span>
          <span>{t("eyebrow")}</span>
        </div>
        <MaskText>
          <h1 className="h2">{t("title")}</h1>
        </MaskText>
        <p className="lead">{t("lead")}</p>

        <div className="loc-grid">
          {locations.map((loc) => (
            <Reveal key={loc.id} className="loc-card" as="div">
              <div className="loc-map">
                <iframe
                  src={loc.mapEmbed}
                  title={`${pickL(loc.name, locale)} ${t("mapAlt")}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="loc-body">
                <h2 className="loc-name">
                  {pickL(loc.name, locale)}
                  <span className="loc-dist">{pickL(loc.district, locale)}</span>
                </h2>
                <p className="loc-addr">{pickL(loc.address, locale)}</p>

                <div className="loc-hours">
                  <span className="loc-k">{t("hours")}</span>
                  <ul>
                    {loc.hours.map((h) => (
                      <li key={h.days.en}>
                        <span>{pickL(h.days, locale)}</span>
                        <span>{h.time ?? t("closed")}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="loc-actions">
                  <a
                    className="btn"
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("directions")} <span aria-hidden="true">→</span>
                  </a>
                  <a className="ghost-link" href={loc.phoneHref}>
                    {t("call")}: {loc.phone}
                  </a>
                  <a
                    className="ghost-link"
                    href={whatsappLink(b("whatsappMessage"))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("whatsapp")}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
