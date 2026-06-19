"use client";

import { useState } from "react";
import Reveal from "./motion/Reveal";
import MaskText from "./motion/MaskText";

/**
 * Opening-list capture. Phase 5 wires this to /api/subscribe (Resend/Sanity).
 * For now it gives optimistic feedback so the section is fully interactive.
 */
export default function TheList() {
  const [done, setDone] = useState(false);

  return (
    <section className="band list-band" id="liste">
      <div className="wrap list-inner">
        <Reveal className="pulse">
          <span className="dot" />
          <span>Genişliyoruz</span>
        </Reveal>
        <Reveal>
          <MaskText>
            <h2>
              İkinci durak <em>yolda.</em>
            </h2>
          </MaskText>
        </Reveal>
        <Reveal as="div">
          <p>
            Mori Yaki şehrin yeni bir noktasına taşınıyor. Aynı ateş, aynı
            deniz, yeni bir adres. Açılış listesine gir, ilk rezervasyon ve özel
            davet senin olsun.
          </p>
        </Reveal>

        <Reveal className="list-form" as="div">
          <form
            className="contents"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <input type="text" placeholder="Ad" aria-label="Ad" required />
            <input
              type="email"
              placeholder="E-posta"
              aria-label="E-posta"
              required
            />
            <button className="btn" type="submit">
              {done ? "Listedesin 火" : "Listeye katıl"}
            </button>
          </form>
        </Reveal>

        <Reveal className="list-note" as="div">
          Sadece açılış ve özel davetler için. İstediğin an çıkarsın.
        </Reveal>
      </div>
    </section>
  );
}
