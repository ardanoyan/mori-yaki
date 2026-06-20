import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * On-brand placeholder for IA routes that are fully built in later phases
 * (/menu -> Phase 4, /rezervasyon -> Phase 5, etc.). Prevents 404s and keeps
 * the nav coherent. The `kanji` is a decorative accent.
 */
export default function PagePlaceholder({
  kanji,
  eyebrow,
  title,
  note,
}: {
  kanji: string;
  eyebrow: string;
  title: string;
  note: string;
}) {
  const c = useTranslations("Common");
  return (
    <section className="band" style={{ paddingTop: "clamp(140px,18vh,220px)" }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">{kanji}</span>
          <span>{eyebrow}</span>
        </div>
        <h1 className="h2">{title}</h1>
        <p className="lead">{note}</p>
        <Link href="/" className="ghost-link mt-10 inline-flex">
          <span aria-hidden="true">←</span> {c("backHome")}
        </Link>
      </div>
    </section>
  );
}
