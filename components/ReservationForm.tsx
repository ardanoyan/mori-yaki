"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { whatsappLink } from "@/lib/site";
import { locations } from "@/lib/locations";
import type { Locale } from "@/i18n/routing";

/**
 * Reservation form shared by the home Visit section and /rezervasyon. Builds a
 * prefilled WhatsApp message from the fields (a real booking path, no backend)
 * and opens the chat. Branch select appears when there is more than one branch.
 * Honeypot drops bots; past dates are blocked; status is announced via aria-live.
 */
export default function ReservationForm() {
  const r = useTranslations("Reserve");
  const b = useTranslations("Bar");
  const locale = useLocale() as Locale;
  const [sent, setSent] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);

  const branches = locations.map((l) => ({ id: l.id, label: l.name[locale] }));

  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = new Date().toISOString().slice(0, 10);
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("company")) return; // honeypot
    const name = String(data.get("name") || "");
    const date = String(data.get("date") || "");
    const guests = String(data.get("guests") || "");
    const phone = String(data.get("phone") || "");
    const branch = String(data.get("branch") || branches[0]?.label || "");
    const lines = [b("whatsappMessage"), "", `${r("name")}: ${name}`];
    if (branch) lines.push(`${r("branch")}: ${branch}`);
    lines.push(`${r("date")}: ${date}`, `${r("guests")}: ${guests}`, `${r("phone")}: ${phone}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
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

      {branches.length > 1 && (
        <div className="field">
          <label htmlFor="res-branch">{r("branch")}</label>
          <select id="res-branch" name="branch" defaultValue={branches[0].label}>
            {branches.map((br) => (
              <option key={br.id}>{br.label}</option>
            ))}
          </select>
        </div>
      )}

      <div className="grid2">
        <div className="field">
          <label htmlFor="res-date">{r("date")}</label>
          <input id="res-date" name="date" type="date" ref={dateRef} required />
        </div>
        <div className="field">
          <label htmlFor="res-guests">{r("guests")}</label>
          <select id="res-guests" name="guests" defaultValue={`2 ${r("guestsUnit")}`}>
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
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />

      <button className="btn" type="submit">
        {sent ? `${r("btnSent")} 火` : `${r("btn")} 火`}
      </button>
      <p className="res-status" role="status" aria-live="polite">
        {sent ? r("sentNote") : ""}
      </p>
    </form>
  );
}
