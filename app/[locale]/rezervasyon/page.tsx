import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import MaskText from "@/components/motion/MaskText";
import ReservationForm from "@/components/ReservationForm";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Reserve" });
  return {
    title: `${t("pageTitle")} · Mori Yaki`,
    description: t("pageLead"),
    alternates: {
      canonical: locale === "tr" ? "/rezervasyon" : `/${locale}/rezervasyon`,
      languages: { tr: "/rezervasyon", en: "/en/rezervasyon", "x-default": "/rezervasyon" },
    },
  };
}

export default async function ReservationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Reserve" });
  const b = await getTranslations({ locale, namespace: "Bar" });
  const c = await getTranslations({ locale, namespace: "Common" });

  return (
    <section className="band" style={{ paddingTop: "clamp(120px,16vh,200px)" }}>
      <div className="wrap" style={{ maxWidth: 640 }}>
        <div className="eyebrow">
          <span className="num">伍</span>
          <span>{t("pageTitle")}</span>
        </div>
        <MaskText>
          <h1 className="h2">{t("pageTitle")}</h1>
        </MaskText>
        <p className="lead" style={{ marginBottom: "1.6rem" }}>
          {t("pageLead")}
        </p>

        <div className="res-card">
          <ReservationForm />
        </div>

        <p style={{ marginTop: "1.6rem", textAlign: "center" }}>
          <a
            className="ghost-link"
            href={whatsappLink(b("whatsappMessage"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            {b("whatsapp")} <span aria-hidden="true">→</span>
          </a>
        </p>

        <Link href="/" className="ghost-link mt-10 inline-flex">
          <span aria-hidden="true">←</span> {c("backHome")}
        </Link>
      </div>
    </section>
  );
}
