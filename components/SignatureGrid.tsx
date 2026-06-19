import Image, { type StaticImageData } from "next/image";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import roll from "@/public/assets/dishes/dish-spicy-roll.jpeg";
import skewers from "@/public/assets/dishes/dish-robata-skewer-platter.jpeg";
import nigiri from "@/public/assets/dishes/dish-seared-tuna-nigiri.jpeg";
import spread from "@/public/assets/dishes/dish-robata-table-spread.jpeg";
import gyoza from "@/public/assets/dishes/dish-gyoza-chili-yogurt.jpeg";

type Sig = {
  kanji: string;
  name: string;
  desc: string;
  img: StaticImageData;
  alt: string;
};

// Names/kanji from the prototype (source of truth); photos are the real shoot.
// dish-robata-skewer-platter repeats once: only 5 distinct food shots exist
// (tracked as a content gap in reference/mori-content.md).
const dishes: Sig[] = [
  { kanji: "火", name: "Mori Roll", desc: "İmza roll, ocak dokunuşu", img: roll, alt: "Mori Roll, acılı soslu maki" },
  { kanji: "炭", name: "Miso Patlıcan Kebabı", desc: "Közde, miso glaze", img: skewers, alt: "Robata şiş tabağı" },
  { kanji: "海", name: "Ebi Snow", desc: "Karides, kar gibi", img: nigiri, alt: "Mühürlenmiş susamlı nigiri" },
  { kanji: "鴨", name: "Yarım Ördek", desc: "Ocak ateşinde", img: spread, alt: "Ocakbaşı sofrası, et şişleri" },
  { kanji: "蟹", name: "Crab Balls", desc: "Yengeç, çıtır", img: gyoza, alt: "Gyoza, acı yağlı yoğurt ile" },
  { kanji: "辛", name: "Acılı Bonfile", desc: "Wok, acı", img: skewers, alt: "Acılı bonfile şişleri" },
];

export default function SignatureGrid() {
  return (
    <section className="band" id="imza">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">弐</span>
          <span>İmza Tabaklar</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2 className="h2">Közün ve denizin imzası.</h2>
          </MaskText>
        </Reveal>

        <Reveal className="sig-grid" as="div">
          {dishes.map((d, i) => (
            <article className="tile" key={`${d.name}-${i}`}>
              <Image
                src={d.img}
                alt={d.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 520px) 100vw, (max-width: 880px) 50vw, 33vw"
                className="tile-img"
              />
              <div className="meta">
                <span className="jp">{d.kanji}</span>
                <span className="nm">{d.name}</span>
                <span className="ds">{d.desc}</span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
