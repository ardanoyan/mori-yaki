import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import CountUp from "./motion/CountUp";

export default function Atmosphere() {
  return (
    <section className="band" id="atmosfer">
      <div className="wrap atmo-inner">
        <div>
          <Reveal className="eyebrow">
            <span className="num">肆</span>
            <span>Atmosfer</span>
          </Reveal>
          <Reveal>
            <MaskText>
              <h2 className="h2">Gece düşmeye başladığında.</h2>
            </MaskText>
          </Reveal>
          <Reveal className="lead" as="div">
            Açık mutfağın közü, canlı müzik ve DJ ile buluşuyor. Bir öğle molası
            kadar sakin, bir cuma gecesi kadar canlı. Boğaz&apos;ın hemen
            üstünde, Sarıyer Armutlu&apos;da.
          </Reveal>
          <Reveal className="stat-row" as="div">
            <div className="stat">
              <div className="v">
                <em>
                  <CountUp value={4.6} />
                </em>
              </div>
              <div className="k">Misafir puanı</div>
            </div>
            <div className="stat">
              <div className="v">
                6<em>/7</em>
              </div>
              <div className="k">Gün açık</div>
            </div>
            <div className="stat">
              <div className="v">
                16<em>:00</em>
              </div>
              <div className="k">Kapılar açılır</div>
            </div>
          </Reveal>
        </div>

        <Reveal className="vibe-card" as="div">
          <ul>
            <li>
              <i>火</i> <span>Açık mutfak · robata közü ortada</span>
            </li>
            <li>
              <i>音</i> <span>Canlı müzik &amp; DJ setleri</span>
            </li>
            <li>
              <i>酒</i> <span>Viski bar &amp; imza kokteyller</span>
            </li>
            <li>
              <i>席</i> <span>Paylaşımlık sofra düzeni</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
