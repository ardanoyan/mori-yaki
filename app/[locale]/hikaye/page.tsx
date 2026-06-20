import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PagePlaceholder from "@/components/PagePlaceholder";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: `${t("hikayeEyebrow")} · Mori Yaki` };
}

export default async function HikayePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages" });
  return (
    <PagePlaceholder
      kanji="物"
      eyebrow={t("hikayeEyebrow")}
      title={t("hikayeTitle")}
      note={t("hikayeNote")}
    />
  );
}
