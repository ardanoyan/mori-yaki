import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Manrope, Shippori_Mincho } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { routing, type Locale } from "@/i18n/routing";
import SmoothScroll from "@/components/motion/SmoothScroll";
import SignatureIntro from "@/components/motion/SignatureIntro";
import Ambient from "@/components/motion/Ambient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-shippori",
  display: "swap",
  preload: false,
});

// Live deployment domain. Switch to the final custom domain once it is live.
const SITE_URL = "https://mori-yaki-arda-bruno-projects.vercel.app";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: t("homeTitle"),
    description: t("homeDescription"),
    alternates: {
      canonical: locale === "tr" ? "/" : `/${locale}`,
      languages: { tr: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: t("homeTitle"),
      description: t("homeDescription"),
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      siteName: "Mori Yaki",
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${manrope.variable} ${shippori.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <SignatureIntro />
          <Ambient />
          <SmoothScroll>
            <Header />
            <main className="pb-16 md:pb-0">{children}</main>
            <Footer />
            <MobileBar />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
