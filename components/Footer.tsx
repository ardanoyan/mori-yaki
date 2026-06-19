import Link from "next/link";
import Wordmark from "./Wordmark";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-sumi-2">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:py-20">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash">
            Ateşin ruhu, doğanın sesi. Robata ateşi ve usta eli sushi, Sarıyer.
          </p>
          <p className="mt-6 font-jp text-2xl text-ember-core/80">森焼</p>
        </div>

        <nav aria-label="Alt menü" className="flex flex-col gap-3">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-ash/70">
            Keşfet
          </h2>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-washi/90 transition-colors hover:text-ember-bright"
            >
              {item.tr}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-ash/70">
            Ziyaret
          </h2>
          <p className="text-sm leading-relaxed text-washi/90">
            {site.addressTr}
          </p>
          <a
            href={site.phoneHref}
            className="text-sm text-washi/90 transition-colors hover:text-ember-bright"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-washi/90 transition-colors hover:text-ember-bright"
          >
            {site.email}
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-washi/90 transition-colors hover:text-ember-bright"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-ash/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Mori Yaki. Tüm hakları saklıdır.</p>
          <Link href="/kvkk" className="transition-colors hover:text-washi">
            KVKK Aydınlatma Metni
          </Link>
        </div>
      </div>
    </footer>
  );
}
