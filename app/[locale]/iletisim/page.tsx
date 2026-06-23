import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import MaskText from "@/components/motion/MaskText";
import { site, whatsappLink } from "@/lib/site";
import { locations, pickL } from "@/lib/locations";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return {
    title: `${t("eyebrow")} · Mori Yaki`,
    description: t("lead"),
    alternates: {
      canonical: locale === "tr" ? "/iletisim" : `/${locale}/iletisim`,
      languages: { tr: "/iletisim", en: "/en/iletisim", "x-default": "/iletisim" },
    },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Contact" });
  const b = await getTranslations({ locale, namespace: "Bar" });
  const l = await getTranslations({ locale, namespace: "Locations" });
  const main = locations[0];

  return (
    <section className="band" style={{ paddingTop: "clamp(120px,16vh,200px)" }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">連</span>
          <span>{t("eyebrow")}</span>
        </div>
        <MaskText>
          <h1 className="h2">{t("title")}</h1>
        </MaskText>
        <p className="lead">{t("lead")}</p>

        <div className="loc-actions" style={{ marginTop: "clamp(28px,4vh,44px)" }}>
          <a
            className="btn"
            href={whatsappLink(b("whatsappMessage"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            {b("whatsapp")} <span aria-hidden="true">→</span>
          </a>
          <a className="ghost-link" href={main.phoneHref}>
            {l("call")}: {main.phone}
          </a>
          <a className="ghost-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a
            className="ghost-link"
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            @moriistanbul
          </a>
        </div>

        <div className="loc-grid">
          {locations.map((loc) => (
            <div className="loc-card" key={loc.id}>
              <div className="loc-map">
                <iframe
                  src={loc.mapEmbed}
                  title={`${pickL(loc.name, locale)} ${l("mapAlt")}`}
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
                  <span className="loc-k">{l("hours")}</span>
                  <ul>
                    {loc.hours.map((h) => (
                      <li key={h.days.en}>
                        <span>{pickL(h.days, locale)}</span>
                        <span>{h.time ?? l("closed")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="loc-actions">
                  <a
                    className="ghost-link"
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l("directions")} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link href="/lokasyonlar" className="ghost-link mt-10 inline-flex">
          {l("eyebrow")} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
