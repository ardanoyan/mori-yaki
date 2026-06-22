import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Wordmark from "./Wordmark";
import DragonSeal from "./motion/DragonSeal";
import { nav, site } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("Nav");
  const f = useTranslations("Footer");
  const year = new Date().getFullYear();
  const footLinks = nav.filter((l) =>
    ["story", "menu", "visit"].includes(l.key)
  );

  return (
    <footer className="border-t border-line pb-10 pt-[clamp(56px,8vh,90px)]">
      <DragonSeal caption="炉端 · 焼 · sarıyer" />
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex items-center gap-3">
            <Wordmark className="[&_img]:h-10 md:[&_img]:h-12" />
            <span className="font-jp text-2xl text-ember-bright">森焼</span>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-7 text-[0.76rem] uppercase tracking-[0.14em] text-ash"
          >
            {footLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-washi">
                {t(l.key)}
              </Link>
            ))}
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-washi"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="mt-[clamp(40px,6vh,64px)] flex flex-wrap justify-between gap-4 border-t border-line pt-7 text-[0.74rem] tracking-[0.04em] text-ash/55">
          <span>
            © {year} {f("rights")}
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <span>{f("tagline")}</span>
            <Link href="/kvkk" className="hover:text-washi">
              {f("kvkk")}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
