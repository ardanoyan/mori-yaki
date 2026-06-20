"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { site } from "@/lib/site";

/**
 * Visit info + reservation request. Phase 5 wires the form to /api/reserve
 * (Resend) and adds the prefilled WhatsApp deep link as the primary path.
 */
export default function VisitReservation() {
  const t = useTranslations("Visit");
  const r = useTranslations("Reserve");
  const [sent, setSent] = useState(false);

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
                FSM Mah. Atatürk Cd. No:9/4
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
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="field">
                <label htmlFor="res-name">{r("name")}</label>
                <input
                  id="res-name"
                  type="text"
                  placeholder={r("namePh")}
                  required
                />
              </div>
              <div className="grid2">
                <div className="field">
                  <label htmlFor="res-date">{r("date")}</label>
                  <input id="res-date" type="date" required />
                </div>
                <div className="field">
                  <label htmlFor="res-guests">{r("guests")}</label>
                  <select id="res-guests" defaultValue={`2 ${r("guestsUnit")}`}>
                    <option>2 {r("guestsUnit")}</option>
                    <option>3 {r("guestsUnit")}</option>
                    <option>4 {r("guestsUnit")}</option>
                    <option>5 {r("guestsUnit")}</option>
                    <option>{r("guestsPlus")}</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="res-phone">{r("phone")}</label>
                <input
                  id="res-phone"
                  type="tel"
                  placeholder="05__ ___ __ __"
                  required
                />
              </div>
              <button className="btn" type="submit">
                {sent ? `${r("btnSent")} 火` : `${r("btn")} 火`}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
