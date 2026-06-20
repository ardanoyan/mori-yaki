import type { StaticImageData } from "next/image";
import roll from "@/public/assets/dishes/dish-spicy-roll.jpeg";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import nigiri from "@/public/assets/dishes/dish-seared-tuna-nigiri.jpeg";
import spread from "@/public/assets/dishes/dish-robata-table-spread.jpeg";
import gyoza from "@/public/assets/dishes/dish-gyoza-chili-yogurt.jpeg";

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
// dish-robata-skewer-platter repeats once (only 5 distinct food shots exist;
// tracked in reference/mori-content.md). This data seeds Sanity in Phase 4.
export const signatureItems: SignatureItem[] = [
  { kanji: "火", name: "Mori Roll", desc: { tr: "İmza roll, ocak dokunuşu", en: "Signature roll, grill touch" }, img: roll, alt: { tr: "Mori Roll, acılı soslu maki", en: "Mori Roll, spicy-sauce maki" } },
  { kanji: "炭", name: "Miso Patlıcan Kebabı", desc: { tr: "Közde, miso glaze", en: "Over coal, miso glaze" }, img: skewers, alt: { tr: "Robata şiş tabağı", en: "Robata skewer platter" } },
  { kanji: "海", name: "Ebi Snow", desc: { tr: "Karides, kar gibi", en: "Prawn, like snow" }, img: nigiri, alt: { tr: "Mühürlenmiş susamlı nigiri", en: "Seared sesame-crust nigiri" } },
  { kanji: "鴨", name: "Yarım Ördek", desc: { tr: "Ocak ateşinde", en: "Over open fire" }, img: spread, alt: { tr: "Ocakbaşı sofrası, et şişleri", en: "Robata table, meat skewers" } },
  { kanji: "蟹", name: "Crab Balls", desc: { tr: "Yengeç, çıtır", en: "Crab, crisp" }, img: gyoza, alt: { tr: "Gyoza, acı yağlı yoğurt ile", en: "Gyoza with chili-oil yogurt" } },
  { kanji: "辛", name: "Acılı Bonfile", desc: { tr: "Wok, acı", en: "Wok, spicy" }, img: skewers, alt: { tr: "Acılı bonfile şişleri", en: "Spicy tenderloin skewers" } },
];

export type Dish = { name: string; desc: Bi; sig?: boolean };

export const menuColumns: { key: "c1" | "c2" | "c4" | "c5"; jp: string; dishes: Dish[] }[] = [
  {
    key: "c1",
    jp: "前菜",
    dishes: [
      { name: "Edamame", desc: { tr: "tütsülenmiş kaya tuzu", en: "smoked rock salt" } },
      { name: "Crab Balls", desc: { tr: "yengeç, çıtır", en: "crab, crisp" }, sig: true },
      { name: "Atom", desc: { tr: "shishito biberi", en: "shishito pepper" } },
      { name: "İkuralı Somon Dip", desc: { tr: "somon havyarı", en: "salmon roe" } },
      { name: "Ördek Gyoza", desc: { tr: "hoisin sos", en: "hoisin sauce" } },
    ],
  },
  {
    key: "c2",
    jp: "寿司",
    dishes: [
      { name: "Mori Roll", desc: { tr: "imza, ocak dokunuşu", en: "signature, grill touch" }, sig: true },
      { name: "Ebi Snow", desc: { tr: "karides, kar", en: "prawn, snow" }, sig: true },
      { name: "Volcano Roll", desc: { tr: "ateşli, acı", en: "fiery, spicy" } },
      { name: "Spicy Tuna Maki", desc: { tr: "ton, jalapeno", en: "tuna, jalapeno" } },
      { name: "Et Nigiri", desc: { tr: "mühürlenmiş et", en: "seared beef" } },
    ],
  },
  {
    key: "c4",
    jp: "主菜",
    dishes: [
      { name: "Teriyaki Somon", desc: { tr: "ızgara, teriyaki", en: "grilled, teriyaki" } },
      { name: "Acılı Bonfile", desc: { tr: "susamlı, acı", en: "sesame, spicy" }, sig: true },
      { name: "Teriyaki Dana Kaburga", desc: { tr: "tatlı patates püresi", en: "sweet potato puree" } },
      { name: "Yarım Ördek", desc: { tr: "krep, hoisin", en: "crepe, hoisin" }, sig: true },
    ],
  },
  {
    key: "c5",
    jp: "飲物",
    dishes: [
      { name: "İmza Kokteyller", desc: { tr: "matcha, yuzu", en: "matcha, yuzu" } },
      { name: "Viski Seçkisi", desc: { tr: "single malt", en: "single malt" } },
      { name: "Sake", desc: { tr: "sıcak / soğuk", en: "hot / cold" } },
      { name: "Japon Birası", desc: { tr: "draft", en: "draft" } },
    ],
  },
];

export const robataRows: { catKey: "rSea" | "rChicken" | "rMeat" | "rVeg"; items: string }[] = [
  { catKey: "rSea", items: "Levrek · Somon · Karides" },
  { catKey: "rChicken", items: "Teriyaki Tavuk · Yuzu Tavuk · Kanat" },
  { catKey: "rMeat", items: "Teriyaki Bonfile · Şaşlık · Miso Patlıcan Kebabı 火" },
  { catKey: "rVeg", items: "Mantar · Shishito · Miso Patlıcan" },
];
