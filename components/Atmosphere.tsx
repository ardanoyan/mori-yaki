import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import CountUp from "./motion/CountUp";

export default function Atmosphere() {
  const t = useTranslations("Atmosphere");
  return (
    <section className="band" id="atmosfer">
      <div className="wrap atmo-inner">
        <div>
          <Reveal className="eyebrow">
            <span className="num">肆</span>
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
          <Reveal className="stat-row" as="div">
            <div className="stat">
              <div className="v">
                <em>
                  <CountUp value={4.6} />
                </em>
              </div>
              <div className="k">{t("s1")}</div>
            </div>
            <div className="stat">
              <div className="v">
                6<em>/7</em>
              </div>
              <div className="k">{t("s2")}</div>
            </div>
            <div className="stat">
              <div className="v">
                16<em>:00</em>
              </div>
              <div className="k">{t("s3")}</div>
            </div>
          </Reveal>
        </div>

        <Reveal className="vibe-card" as="div">
          <ul>
            <li>
              <i>火</i> <span>{t("v1")}</span>
            </li>
            <li>
              <i>音</i> <span>{t("v2")}</span>
            </li>
            <li>
              <i>酒</i> <span>{t("v3")}</span>
            </li>
            <li>
              <i>席</i> <span>{t("v4")}</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
