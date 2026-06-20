import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import Drift from "./motion/Drift";

export default function ConceptDuo() {
  const t = useTranslations("Concept");
  return (
    <section className="band" id="concept">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">壱</span>
          <span>{t("eyebrow")}</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2 className="h2">{t("title")}</h2>
          </MaskText>
        </Reveal>
        <Reveal className="lead" as="div">
          {t("lead")}
        </Reveal>

        <div className="duo">
          <Reveal className="pane fire">
            <Drift className="big-kanji" dir={-1}>
              火
            </Drift>
            <span className="label">{t("fireLabel")}</span>
            <h3>{t("fireH")}</h3>
            <p>{t("fireP")}</p>
          </Reveal>
          <Reveal className="pane sea" delay={0.08}>
            <Drift className="big-kanji" dir={1}>
              海
            </Drift>
            <span className="label">{t("seaLabel")}</span>
            <h3>{t("seaH")}</h3>
            <p>{t("seaP")}</p>
          </Reveal>
        </div>

        <Reveal className="concept-note" as="div">
          {t("note")}
        </Reveal>
      </div>
    </section>
  );
}
