import type { StaticImageData } from "next/image";
import roll from "@/public/assets/dishes/dish-spicy-roll.jpeg";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import spread from "@/public/assets/dishes/dish-robata-table-spread.jpeg";
import gyoza from "@/public/assets/dishes/dish-gyoza-chili-yogurt.jpeg";
import dragonRoll from "@/public/assets/dishes/dish-dragon-roll.jpg";
import spicyGlazed from "@/public/assets/dishes/dish-spicy-glazed.jpg";

import type { Locale } from "@/i18n/routing";

type Bi = { tr: string; en: string };
export const pick = (b: Bi, l: Locale) => b[l];

export type SignatureItem = {
  kanji: string;
  name: string;
  desc: Bi;
  img: StaticImageData;
  alt: Bi;
};

// Names/kanji from the prototype (source of truth); photos are the real shoot.
// Six distinct dishes. This data seeds Sanity in Phase 4.
export const signatureItems: SignatureItem[] = [
  { kanji: "火", name: "Mori Roll", desc: { tr: "İmza roll, ocak dokunuşu", en: "Signature roll, grill touch" }, img: dragonRoll, alt: { tr: "Mori Roll, imza maki", en: "Mori Roll, signature maki" } },
  { kanji: "炭", name: "Miso Patlıcan Kebabı", desc: { tr: "Közde, miso glaze", en: "Over coal, miso glaze" }, img: skewers, alt: { tr: "Robata şiş tabağı", en: "Robata skewer platter" } },
  { kanji: "海", name: "Ebi Snow", desc: { tr: "Karides, kar gibi", en: "Prawn, like snow" }, img: roll, alt: { tr: "Ebi Snow, acılı soslu maki", en: "Ebi Snow, spicy-sauce maki" } },
  { kanji: "鴨", name: "Yarım Ördek", desc: { tr: "Ocak ateşinde", en: "Over open fire" }, img: spread, alt: { tr: "Ocakbaşı sofrası, et şişleri", en: "Robata table, meat skewers" } },
  { kanji: "蟹", name: "Crab Balls", desc: { tr: "Yengeç, çıtır", en: "Crab, crisp" }, img: gyoza, alt: { tr: "Gyoza, acı yağlı yoğurt ile", en: "Gyoza with chili-oil yogurt" } },
  { kanji: "辛", name: "Acılı Bonfile", desc: { tr: "Susamlı, acı", en: "Sesame, spicy" }, img: spicyGlazed, alt: { tr: "Acılı sırlı bonfile", en: "Spicy glazed tenderloin" } },
];

// Single source of truth for the menu (home teaser + full /menu page).
// Prices in Turkish lira. Names stay as written; descriptions are bilingual.
export type MenuItem = { name: string; price: number; desc?: Bi; sig?: boolean };
export type MenuGroup = { title: Bi; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  jp: string;
  title: Bi;
  note: Bi;
  items?: MenuItem[];
  groups?: MenuGroup[];
};

export const fullMenu: MenuCategory[] = [
  {
    id: "mezeler",
    jp: "前菜",
    title: { tr: "Mezeler", en: "Starters" },
    note: { tr: "başlangıçlar, paylaşılır", en: "to begin, to share" },
    items: [
      { name: "Edamame", price: 180, desc: { tr: "tütsülenmiş kaya tuzu", en: "smoked rock salt" } },
      { name: "Crab Balls", price: 240, sig: true, desc: { tr: "yengeç, çıtır", en: "crab, crisp" } },
      { name: "Atom", price: 220, desc: { tr: "shishito biberi, tempura", en: "shishito pepper, tempura" } },
      { name: "İkuralı Somon Dip", price: 280, desc: { tr: "somon havyarı, krema", en: "salmon roe, cream" } },
      { name: "Ördek Gyoza", price: 260, desc: { tr: "hoisin sos", en: "hoisin sauce" } },
    ],
  },
  {
    id: "susi",
    jp: "寿司",
    title: { tr: "Suşi & Roller", en: "Sushi & Rolls" },
    note: { tr: "usta elinde, tek tek", en: "by hand, one by one" },
    items: [
      { name: "Mori Roll", price: 360, sig: true, desc: { tr: "imza roll, ocak dokunuşu", en: "signature roll, grill touch" } },
      { name: "Ebi Snow", price: 340, sig: true, desc: { tr: "karides, kar gibi", en: "prawn, like snow" } },
      { name: "Volcano Roll", price: 330, desc: { tr: "ateşli, acı", en: "fiery, spicy" } },
      { name: "Spicy Tuna Maki", price: 310, desc: { tr: "ton, jalapeno", en: "tuna, jalapeño" } },
      { name: "Et Nigiri", price: 290, desc: { tr: "mühürlenmiş et, 2 adet", en: "seared beef, 2 pieces" } },
    ],
  },
  {
    id: "robata",
    jp: "炭火串",
    title: { tr: "Robata Şişler", en: "Robata Skewers" },
    note: { tr: "binchotan közünde", en: "over binchotan coal" },
    groups: [
      {
        title: { tr: "Denizden", en: "From the Sea" },
        items: [
          { name: "Levrek", price: 180 },
          { name: "Somon", price: 190 },
          { name: "Karides", price: 210 },
        ],
      },
      {
        title: { tr: "Tavuk", en: "Chicken" },
        items: [
          { name: "Teriyaki Tavuk", price: 160 },
          { name: "Yuzu Tavuk", price: 170 },
          { name: "Kanat", price: 150 },
        ],
      },
      {
        title: { tr: "Et", en: "Meat" },
        items: [
          { name: "Teriyaki Bonfile", price: 320 },
          { name: "Şaşlık", price: 280 },
          { name: "Miso Patlıcan Kebabı", price: 240, sig: true },
        ],
      },
      {
        title: { tr: "Sebze", en: "Vegetable" },
        items: [
          { name: "Mantar", price: 140 },
          { name: "Shishito", price: 130 },
          { name: "Miso Patlıcan", price: 150 },
        ],
      },
    ],
  },
  {
    id: "ana",
    jp: "主菜",
    title: { tr: "Ana Yemekler", en: "Mains" },
    note: { tr: "ocaktan, doyurucu", en: "from the grill, hearty" },
    items: [
      { name: "Teriyaki Somon", price: 520, desc: { tr: "ızgara, teriyaki", en: "grilled, teriyaki" } },
      { name: "Acılı Bonfile", price: 620, sig: true, desc: { tr: "susamlı, acı", en: "sesame, spicy" } },
      { name: "Teriyaki Dana Kaburga", price: 680, desc: { tr: "tatlı patates püresi", en: "sweet potato puree" } },
      { name: "Yarım Ördek", price: 760, sig: true, desc: { tr: "krep, hoisin", en: "crepe, hoisin" } },
    ],
  },
  {
    id: "ickiler",
    jp: "飲物",
    title: { tr: "İçkiler", en: "Drinks" },
    note: { tr: "ateş ve deniz yanında", en: "alongside fire and sea" },
    items: [
      { name: "İmza Kokteyller", price: 320, desc: { tr: "matcha, yuzu, sakura", en: "matcha, yuzu, sakura" } },
      { name: "Viski Seçkisi", price: 420, desc: { tr: "single malt", en: "single malt" } },
      { name: "Sake", price: 260, desc: { tr: "sıcak / soğuk", en: "hot / cold" } },
      { name: "Japon Birası", price: 180, desc: { tr: "draft", en: "draft" } },
    ],
  },
];
