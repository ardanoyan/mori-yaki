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

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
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
