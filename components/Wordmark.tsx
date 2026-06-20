import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import logo from "@/public/assets/brand/logo-mori-yaki-dragon.jpg";

/**
 * Brand mark (hybrid identity): the real gold-dragon "MORI YAKI" logo.
 * The 森焼 kanji is used separately as a decorative accent in hero/concept.
 * NOTE: logo asset is a maroon-background raster; a transparent SVG from the
 * client is the ideal replacement (tracked in reference/mori-content.md gaps).
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  const t = useTranslations("Nav");
  return (
    <Link
      href="/"
      aria-label={t("home")}
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src={logo}
        alt="Mori Yaki"
        priority
        className="h-7 w-auto rounded-sm md:h-8"
        sizes="160px"
      />
    </Link>
  );
}
