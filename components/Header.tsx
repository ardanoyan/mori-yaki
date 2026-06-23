"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import Wordmark from "./Wordmark";
import { nav } from "@/lib/site";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

function LangSwitch({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const other = locale === "tr" ? "en" : "tr";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: other })}
      className={`font-semibold tracking-widest text-ash transition-colors hover:text-washi ${
        compact ? "text-left text-sm" : "text-sm"
      }`}
      aria-label={other === "en" ? "Switch to English" : "Türkçe'ye geç"}
    >
      {other.toUpperCase()}
    </button>
  );
}

export default function Header() {
  const t = useTranslations("Nav");
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-line bg-sumi-2/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between md:h-20">
        <Wordmark />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Ana menü">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-ash transition-colors hover:text-washi"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LangSwitch />
          <Link
            href="/#rezervasyon"
            className="rounded-full bg-ember px-5 py-2 text-sm font-semibold text-sumi transition-colors hover:bg-ember-bright"
          >
            {t("reserve")}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={t("menuLabel")}
          aria-expanded={open}
        >
          <span className="relative block h-4 w-6">
            <span className="absolute left-0 top-0 h-0.5 w-full bg-washi" />
            <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-washi" />
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-washi" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
          >
            <div
              className="absolute inset-0 bg-sumi/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t("menuLabel")}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-sumi-2 px-7 pb-10 pt-6"
              initial={{ x: reduced ? 0 : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: reduced ? 0 : "100%" }}
              transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <Wordmark />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("close")}
                  className="text-sm font-medium text-ash hover:text-washi"
                >
                  {t("close")}
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-6" aria-label="Mobil menü">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-washi"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-4">
                <LangSwitch compact />
                <Link
                  href="/#rezervasyon"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-ember px-6 py-3 text-center text-sm font-semibold text-sumi"
                >
                  {t("reserve")}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
