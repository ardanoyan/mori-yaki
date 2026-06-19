import Link from "next/link";
import Wordmark from "./Wordmark";
import { site } from "@/lib/site";

const footLinks = [
  { href: "/#concept", label: "Konsept" },
  { href: "/#menu", label: "Menü" },
  { href: "/#ziyaret", label: "Ziyaret" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-[clamp(56px,8vh,90px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex items-center gap-3">
            <Wordmark className="[&_img]:h-10 md:[&_img]:h-12" />
            <span className="font-jp text-2xl text-ember-bright">森焼</span>
          </div>
          <nav
            aria-label="Alt menü"
            className="flex flex-wrap gap-7 text-[0.76rem] uppercase tracking-[0.14em] text-ash"
          >
            {footLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-washi">
                {l.label}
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
            © {new Date().getFullYear()} Mori Yaki · Japon Ocakbaşı &amp; Suşi ·
            Sarıyer / İstanbul
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Ateşin ve denizin buluştuğu yer.</span>
            <Link href="/kvkk" className="hover:text-washi">
              KVKK
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
