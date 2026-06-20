import { defineRouting } from "next-intl/routing";

// Turkish is the default locale at `/`; English is a full second locale at `/en`.
export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "as-needed",
  // Turkish-first brand: "/" always serves TR. No Accept-Language redirect;
  // visitors switch to EN explicitly via the header toggle.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
