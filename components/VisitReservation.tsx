"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { site, whatsappLink } from "@/lib/site";

/**
 * Visit info + reservation request. The form is a real path today: it builds a
 * prefilled WhatsApp message from the fields and opens the chat (no backend
 * needed). A hidden honeypot drops bots. A future phase can add /api/reserve.
 */
export default function VisitReservation() {
  const t = useTranslations("Visit");
  const r = useTranslations("Reserve");
  const b = useTranslations("Bar");
  const [sent, setSent] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);

  // Block past dates without touching React state (avoids a hydration mismatch
  // between the build-time and client "today").
  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = new Date().toISOString().slice(0, 10);
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real users never fill this hidden field.
    if (data.get("company")) return;
    const name = String(data.get("name") || "");
    const date = String(data.get("date") || "");
    const guests = String(data.get("guests") || "");
    const phone = String(data.get("phone") || "");
    const msg = `${b("whatsappMessage")}\n\n${r("name")}: ${name}\n${r("date")}: ${date}\n${r("guests")}: ${guests}\n${r("phone")}: ${phone}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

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
            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="res-name">{r("name")}</label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={r("namePh")}
                  required
                />
              </div>
              <div className="grid2">
                <div className="field">
                  <label htmlFor="res-date">{r("date")}</label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    ref={dateRef}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="res-guests">{r("guests")}</label>
                  <select
                    id="res-guests"
                    name="guests"
                    defaultValue={`2 ${r("guestsUnit")}`}
                  >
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
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  pattern="[0-9+()\s]{7,}"
                  title={r("phone")}
                  placeholder="05__ ___ __ __"
                  required
                />
              </div>
              {/* Honeypot: visually hidden, off the tab order. */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: 1,
                  height: 1,
                  opacity: 0,
                }}
              />
              <button className="btn" type="submit">
                {sent ? `${r("btnSent")} 火` : `${r("btn")} 火`}
              </button>
              <p className="res-status" role="status" aria-live="polite">
                {sent ? r("sentNote") : ""}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
