"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Wordmark from "./Wordmark";
import { nav } from "@/lib/site";

// Phase 1 uses Turkish labels directly; Phase 3 swaps these for next-intl.
const LABELS = { lang: "EN", reserve: "Rezervasyon", menu: "Menü", close: "Kapat" };

export default function Header() {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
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

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Ana menü">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-ash transition-colors hover:text-washi"
            >
              {item.tr}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            className="text-sm font-semibold tracking-widest text-ash transition-colors hover:text-washi"
            aria-label="Switch to English"
          >
            {LABELS.lang}
          </button>
          <Link
            href="/#rezervasyon"
            className="rounded-full bg-ember px-5 py-2 text-sm font-semibold text-sumi transition-colors hover:bg-ember-bright"
          >
            {LABELS.reserve}
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={LABELS.menu}
          aria-expanded={open}
        >
          <span className="relative block h-4 w-6">
            <span className="absolute left-0 top-0 h-0.5 w-full bg-washi" />
            <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-washi" />
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-washi" />
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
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
                  aria-label={LABELS.close}
                  className="text-sm font-medium text-ash hover:text-washi"
                >
                  {LABELS.close}
                </button>
              </div>

              <nav
                className="mt-12 flex flex-col gap-6"
                aria-label="Mobil menü"
              >
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-washi"
                  >
                    {item.tr}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-4">
                <button
                  type="button"
                  className="text-left text-sm font-semibold tracking-widest text-ash"
                >
                  {LABELS.lang}
                </button>
                <Link
                  href="/#rezervasyon"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-ember px-6 py-3 text-center text-sm font-semibold text-sumi"
                >
                  {LABELS.reserve}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
