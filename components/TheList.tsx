"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";
import DragonBackdrop from "./motion/DragonBackdrop";

/**
 * Opening-list capture. Phase 5 wires this to /api/subscribe (Resend/Sanity).
 * For now it gives optimistic feedback so the section is fully interactive.
 */
export default function TheList() {
  const t = useTranslations("List");
  const [done, setDone] = useState(false);

  return (
    <section className="band list-band relative overflow-hidden" id="liste">
      <DragonBackdrop
        className="left-1/2 top-1/2 w-[min(560px,82vw)] -translate-x-1/2 -translate-y-1/2"
        opacity={0.16}
        drift={70}
      />
      <div className="wrap list-inner relative">
        <Reveal className="pulse">
          <span className="dot" />
          <span>{t("pulse")}</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2>
              {t("titleLead")} <em>{t("titleEm")}</em>
            </h2>
          </MaskText>
        </Reveal>
        <Reveal as="div">
          <p>{t("p")}</p>
        </Reveal>

        <Reveal className="list-form" as="div">
          <form
            className="contents"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <input
              type="text"
              placeholder={t("namePh")}
              aria-label={t("namePh")}
              required
            />
            <input
              type="email"
              placeholder={t("emailPh")}
              aria-label={t("emailPh")}
              required
            />
            <button className="btn" type="submit">
              {done ? `${t("btnDone")} 火` : t("btn")}
            </button>
          </form>
        </Reveal>

        <Reveal className="list-note" as="div">
          {t("note")}
        </Reveal>
      </div>
    </section>
  );
}
