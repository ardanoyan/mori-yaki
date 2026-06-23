import type { MetadataRoute } from "next";

const BASE = "https://mori-yaki-arda-bruno-projects.vercel.app";

// Public, finished routes only (placeholder routes are intentionally omitted).
const paths = ["", "/menu", "/hikaye", "/lokasyonlar", "/rezervasyon", "/iletisim"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
    alternates: {
      languages: {
        tr: `${BASE}${path}`,
        en: `${BASE}/en${path}`,
      },
    },
  }));
}
