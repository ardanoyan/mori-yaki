"use client";

import { useState } from "react";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import { site } from "@/lib/site";

/**
 * Visit info + reservation request. Phase 5 wires the form to /api/reserve
 * (Resend) and adds the prefilled WhatsApp deep link as the primary path.
 */
export default function VisitReservation() {
  const [sent, setSent] = useState(false);

  return (
    <section className="band" id="ziyaret">
      <div className="wrap">
        <Reveal className="eyebrow">
          <span className="num">伍</span>
          <span>Ziyaret &amp; Rezervasyon</span>
        </Reveal>

        <div className="res-grid" id="rezervasyon">
          <Reveal as="div">
            <MaskText>
              <h2 className="h2" style={{ marginBottom: "1.4rem" }}>
                Sizi bekliyoruz.
              </h2>
            </MaskText>
            <div className="info-row">
              <div className="k">Adres</div>
              <div className="v">
                FSM Mah. Atatürk Cd. No:9/4
                <br />
                Armutlu, 34470 Sarıyer / İstanbul
                <small>
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                    Yol tarifi al →
                  </a>
                </small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">Saatler</div>
              <div className="v">
                Salı – Pazar · 16:00 – geç
                <small>Pazartesi kapalı</small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">İletişim</div>
              <div className="v">
                <a href={site.phoneHref}>{site.phone}</a>
                <small>WhatsApp ile de rezervasyon</small>
              </div>
            </div>
            <div className="info-row">
              <div className="k">Sosyal</div>
              <div className="v">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  @moriistanbul
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="res-card" as="div">
            <h3>Masa ayırt</h3>
            <p>Birkaç saniye sürer. Talebinizi alır almaz size dönüş yaparız.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="field">
                <label htmlFor="res-name">Ad Soyad</label>
                <input id="res-name" type="text" placeholder="Adınız" required />
              </div>
              <div className="grid2">
                <div className="field">
                  <label htmlFor="res-date">Tarih</label>
                  <input id="res-date" type="date" required />
                </div>
                <div className="field">
                  <label htmlFor="res-guests">Kişi</label>
                  <select id="res-guests" defaultValue="2 kişi">
                    <option>2 kişi</option>
                    <option>3 kişi</option>
                    <option>4 kişi</option>
                    <option>5 kişi</option>
                    <option>6+ kişi</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="res-phone">Telefon</label>
                <input id="res-phone" type="tel" placeholder="05__ ___ __ __" required />
              </div>
              <button className="btn" type="submit">
                {sent ? "Talebiniz alındı 火" : "Talebi gönder 火"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
