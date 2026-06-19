import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";

function Dish({ name, desc, sig }: { name: string; desc: string; sig?: boolean }) {
  return (
    <div className={`dish${sig ? " sig" : ""}`}>
      <span className="nm">{name}</span>
      <span className="ds">{desc}</span>
    </div>
  );
}

export default function MenuPreview() {
  return (
    <section className="band" id="menu">
      <div className="wrap">
        <div className="menu-head">
          <div>
            <Reveal className="eyebrow">
              <span className="num">参</span>
              <span>Menü</span>
            </Reveal>
            <Reveal>
              <MaskText>
                <h2 className="h2">Sofradan birkaç başlık.</h2>
              </MaskText>
            </Reveal>
          </div>
          <Reveal as="span">
            <a href="/menu" className="ghost-link">
              Tam menü <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>

        <div className="menu-grid">
          <Reveal className="menu-col" as="div">
            <h4>
              <span>Mezeler</span> <span className="jp">前菜</span>
            </h4>
            <Dish name="Edamame" desc="tütsülenmiş kaya tuzu" />
            <Dish name="Crab Balls" desc="yengeç, çıtır" sig />
            <Dish name="Atom" desc="shishito biberi" />
            <Dish name="İkuralı Somon Dip" desc="somon havyarı" />
            <Dish name="Ördek Gyoza" desc="hoisin sos" />
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>Suşi &amp; Roller</span> <span className="jp">寿司</span>
            </h4>
            <Dish name="Mori Roll" desc="imza, ocak dokunuşu" sig />
            <Dish name="Ebi Snow" desc="karides, kar" sig />
            <Dish name="Volcano Roll" desc="ateşli, acı" />
            <Dish name="Spicy Tuna Maki" desc="ton, jalapeno" />
            <Dish name="Et Nigiri" desc="mühürlenmiş et" />
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4 style={{ gridColumn: "1/-1" }}>
              <span>Robata Şişler</span> <span className="jp">炭火串</span>
            </h4>
            <div className="robata-rows">
              <div className="rrow">
                <span className="cat">Denizden</span>
                <span className="items">Levrek · Somon · Karides</span>
              </div>
              <div className="rrow">
                <span className="cat">Tavuk</span>
                <span className="items">Teriyaki Tavuk · Yuzu Tavuk · Kanat</span>
              </div>
              <div className="rrow">
                <span className="cat">Et</span>
                <span className="items">
                  Teriyaki Bonfile · Şaşlık · Miso Patlıcan Kebabı 火
                </span>
              </div>
              <div className="rrow">
                <span className="cat">Sebze</span>
                <span className="items">Mantar · Shishito · Miso Patlıcan</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>Ana Yemekler</span> <span className="jp">主菜</span>
            </h4>
            <Dish name="Teriyaki Somon" desc="ızgara, teriyaki" />
            <Dish name="Acılı Bonfile" desc="susamlı, acı" sig />
            <Dish name="Teriyaki Dana Kaburga" desc="tatlı patates püresi" />
            <Dish name="Yarım Ördek" desc="krep, hoisin" sig />
          </Reveal>

          <Reveal className="menu-col" as="div">
            <h4>
              <span>İçkiler</span> <span className="jp">飲物</span>
            </h4>
            <Dish name="İmza Kokteyller" desc="matcha, yuzu" />
            <Dish name="Viski Seçkisi" desc="single malt" />
            <Dish name="Sake" desc="sıcak / soğuk" />
            <Dish name="Japon Birası" desc="draft" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
