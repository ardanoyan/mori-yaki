import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import Drift from "./motion/Drift";

export default function ConceptDuo() {
  return (
    <section className="band" id="concept">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">壱</span>
          <span>Konsept</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2 className="h2">Ateş ve deniz, aynı sofrada.</h2>
          </MaskText>
        </Reveal>
        <Reveal className="lead" as="div">
          Mori Yaki, geleneksel Japon ocakbaşı (robatayaki) kültürünü
          İstanbul&apos;un ruhuyla buluşturuyor. Bir yanda binchotan közünde
          mühürlenen şişler, diğer yanda usta ellerde tek tek şekillenen suşi.
          İki mutfak, tek ateşin etrafında.
        </Reveal>

        <div className="duo">
          <Reveal className="pane fire">
            <Drift className="big-kanji" dir={-1}>
              火
            </Drift>
            <span className="label">Robata · Ocak</span>
            <h3>Ateş</h3>
            <p>
              Kömür ateşinde mühürlenen levrek, jumbo karides, teriyaki bonfile
              ve imza miso patlıcan kebabı. Japon kushiyaki geleneği,
              ocakbaşının dumanıyla.
            </p>
          </Reveal>
          <Reveal className="pane sea" delay={0.08}>
            <Drift className="big-kanji" dir={1}>
              海
            </Drift>
            <span className="label">Suşi · Sashimi</span>
            <h3>Deniz</h3>
            <p>
              Günün taze balığı, modern roller ve sashimi seçkisi. Klasiklere
              ocakbaşı dokunuşu katan, paylaşılmak için tasarlanmış tabaklar.
            </p>
          </Reveal>
        </div>

        <Reveal className="concept-note" as="div">
          Açık mutfak ortada. Ateş gösterinin bir parçası, dekor değil.
        </Reveal>
      </div>
    </section>
  );
}
