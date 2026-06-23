import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import ReservationForm from "./ReservationForm";
import { site } from "@/lib/site";

/**
 * Home visit info + reservation. The form (a real WhatsApp booking path) lives
 * in the shared ReservationForm, also used on /rezervasyon.
 */
export default function VisitReservation() {
  const t = useTranslations("Visit");
  const r = useTranslations("Reserve");

  return (
    <section className="band" id="ziyaret">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">伍</span>
          <span>{t("eyebrow")}</span>
        </Reveal>

        <div className="res-grid" id="rezervasyon">
          <Reveal as="div">
            <MaskText>
              <h2 className="h2" style={{ marginBottom: "1.4rem" }}>
                {t("title")}
              </h2>
            </MaskText>
            <div className="info-row">
              <div className="k">{t("addr")}</div>
              <div className="v">
                FSM Mah. Atatürk Cd. No:9/4, Armutlu
                <br />
                34470 Sarıyer / İstanbul
                <small>
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                    {t("dir")} →
                  </a>
                </small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">{t("hours")}</div>
              <div className="v">
                {t("hoursValue")}
                <small>{t("closed")}</small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">{t("contact")}</div>
              <div className="v">
                <a href={site.phoneHref}>{site.phone}</a>
                <small>{t("wa")}</small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">{t("social")}</div>
              <div className="v">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  @moriistanbul
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="res-card" as="div">
            <h3>{r("title")}</h3>
            <p>{r("p")}</p>
            <ReservationForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
