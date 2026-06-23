/**
 * Branch data. Single source for the locations page, footer, contact and the
 * per-location Restaurant JSON-LD. CMS-ready shape (moves to Sanity later).
 * Only real, client-confirmed branches are listed; add Moda/Kadikoy here once
 * its address, phone, hours and map are provided.
 */
export type Bi = { tr: string; en: string };

export type HoursRow = { days: Bi; time: string | null }; // time null = closed
export type SchemaHours = { dayOfWeek: string[]; opens: string; closes: string };

export type Location = {
  id: string;
  name: Bi;
  district: Bi;
  address: Bi;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  instagram: string;
  mapsUrl: string;
  mapEmbed: string;
  hours: HoursRow[];
  schemaHours: SchemaHours[];
};

export const locations: Location[] = [
  {
    id: "sariyer",
    name: { tr: "Sarıyer", en: "Sarıyer" },
    district: { tr: "Sarıyer, İstanbul", en: "Sarıyer, Istanbul" },
    address: {
      tr: "FSM Mah. Atatürk Cd. No:9/4, Armutlu, 34470 Sarıyer / İstanbul",
      en: "FSM Mah. Ataturk Cd. No:9/4, Armutlu, 34470 Sariyer / Istanbul",
    },
    phone: "+90 533 036 16 97",
    phoneHref: "tel:+905330361697",
    whatsapp: "905330361697",
    instagram: "https://www.instagram.com/moriistanbul/",
    mapsUrl: "https://share.google/gFAZztP2L5O0LdP0d",
    mapEmbed:
      "https://maps.google.com/maps?q=FSM%20Mah.%20Ataturk%20Cd.%20No%3A9%2F4%20Sariyer%20Istanbul&z=15&output=embed",
    hours: [
      { days: { tr: "Salı – Perşembe", en: "Tue – Thu" }, time: "16:00 – 00:00" },
      { days: { tr: "Cuma – Cumartesi", en: "Fri – Sat" }, time: "13:00 – 01:00" },
      { days: { tr: "Pazar", en: "Sun" }, time: "13:00 – 22:00" },
      { days: { tr: "Pazartesi", en: "Mon" }, time: null },
    ],
    schemaHours: [
      { dayOfWeek: ["Tuesday", "Wednesday", "Thursday"], opens: "16:00", closes: "00:00" },
      { dayOfWeek: ["Friday", "Saturday"], opens: "13:00", closes: "01:00" },
      { dayOfWeek: ["Sunday"], opens: "13:00", closes: "22:00" },
    ],
  },
];

export const pickL = (b: Bi, l: "tr" | "en") => b[l];
