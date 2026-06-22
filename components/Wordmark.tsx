import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import dragon from "@/public/assets/brand/dragon-gold.svg";

/**
 * Brand lockup: the transparent gold dragon emblem + "Mori Yaki" in Fraunces.
 * Replaces the maroon-background raster logo. Hover lifts a faint ember glow
 * on the emblem (restrained).
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  const t = useTranslations("Nav");
  return (
    <Link
      href="/"
      aria-label={t("home")}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <Image
        src={dragon}
        alt=""
        priority
        sizes="32px"
        className="h-7 w-auto transition-[filter] duration-500 group-hover:[filter:drop-shadow(0_0_10px_rgba(230,83,28,.55))] md:h-8"
      />
      <span className="font-display text-base font-medium tracking-[0.06em] text-washi md:text-lg">
        Mori Yaki
      </span>
    </Link>
  );
}
