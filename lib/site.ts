/**
 * Static site data. Real Mori Yaki details captured from sushimoriistanbul.com.
 * Content-managed data (menu, gallery, hours) moves to Sanity in Phase 4;
 * these are stable brand/contact constants.
 */
export const site = {
  name: "Mori Yaki",
  phone: "+90 533 036 16 97",
  phoneHref: "tel:+905330361697",
  whatsapp: "905330361697", // confirm with client that this matches phone
  email: "moriyakiistanbul@gmail.com",
  instagram: "https://www.instagram.com/moriistanbul/",
  addressTr: "FSM Mah. Atatürk Cd. No:9/4, Armutlu, 34470, Sarıyer / İstanbul",
  addressEn: "FSM Mah. Ataturk Cd. No:9/4, Armutlu, 34470, Sariyer / Istanbul",
  mapUrl: "https://maps.google.com/?q=Mori+Yaki+Sariyer+Istanbul",
} as const;

/** Primary nav. hrefs are locale-agnostic; Phase 3 prefixes the locale. */
export const nav = [
  { href: "/menu", tr: "Menü", en: "Menu" },
  { href: "/hikaye", tr: "Hikaye", en: "Story" },
  { href: "/galeri", tr: "Galeri", en: "Gallery" },
  { href: "/rezervasyon", tr: "Rezervasyon", en: "Reservation" },
  { href: "/iletisim", tr: "İletişim", en: "Contact" },
] as const;

/** Prefilled WhatsApp deep link (Phase 5 reservation form extends this). */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
