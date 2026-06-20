import { useTranslations } from "next-intl";
import { site, whatsappLink } from "@/lib/site";

/**
 * Fixed bottom action bar (mobile only): the two things a hungry visitor
 * actually wants. Call + WhatsApp reservation, the way Mori books today.
 */
export default function MobileBar() {
  const t = useTranslations("Bar");
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sumi-2/90 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2">
        <a
          href={site.phoneHref}
          className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-washi"
        >
          <span aria-hidden>📞</span> {t("call")}
        </a>
        <a
          href={whatsappLink(t("whatsappMessage"))}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 bg-ember py-4 text-sm font-semibold text-sumi"
        >
          <span aria-hidden>💬</span> {t("whatsapp")}
        </a>
      </div>
    </div>
  );
}
