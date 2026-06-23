import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import HeroVideo from "@/components/HeroVideo";
import Marquee from "@/components/Marquee";
import InkTulip from "@/components/motion/InkTulip";
import ConceptDuo from "@/components/ConceptDuo";
import MaskedVideo from "@/components/MaskedVideo";
import SignatureGrid from "@/components/SignatureGrid";
import MenuPreview from "@/components/MenuPreview";
import Atmosphere from "@/components/Atmosphere";
import PhotoStrip from "@/components/PhotoStrip";
import TheList from "@/components/TheList";
import VisitReservation from "@/components/VisitReservation";
import { locations } from "@/lib/locations";

const SITE_URL = "https://mori-yaki-arda-bruno-projects.vercel.app";

// Restaurant structured data, one node per real branch. Hours from lib/locations.
const jsonLd = locations.map((loc) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: locations.length > 1 ? `Mori Yaki ${loc.name.en}` : "Mori Yaki",
  servesCuisine: ["Japanese", "Sushi", "Robatayaki"],
  priceRange: "$$$",
  url: SITE_URL,
  hasMenu: `${SITE_URL}/menu`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: loc.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "FSM Mah. Atatürk Cd. No:9/4, Armutlu",
    addressLocality: "Sarıyer",
    addressRegion: "İstanbul",
    postalCode: "34470",
    addressCountry: "TR",
  },
  openingHoursSpecification: loc.schemaHours.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.dayOfWeek,
    opens: s.opens,
    closes: s.closes,
  })),
  sameAs: [loc.instagram],
}));

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroVideo />
      <Marquee />
      <ConceptDuo />
      <MaskedVideo />
      <SignatureGrid locale={locale} />
      <MenuPreview locale={locale} />
      <Atmosphere />
      <InkTulip className="mx-auto my-[clamp(40px,8vh,100px)] w-[clamp(150px,20vw,240px)]" />
      <PhotoStrip />
      <TheList />
      <VisitReservation />
    </>
  );
}
