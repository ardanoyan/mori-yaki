import { ImageResponse } from "next/og";

export const alt = "Mori Yaki, Japon Ocakbasi & Susi, Sariyer Istanbul";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded share card: dark ember ground, wordmark, tagline. Locale-agnostic.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(60% 60% at 50% 42%, #2a1208 0%, #14100e 55%, #0d0a09 100%)",
          color: "#efe7da",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 14,
            textTransform: "uppercase",
            color: "#9d8f80",
          }}
        >
          炭火 · Ocakbasi · 寿司
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 600, marginTop: 18 }}>
          <span>Mori&nbsp;</span>
          <span style={{ color: "#e6531c", fontStyle: "italic" }}>Yaki</span>
        </div>
        <div style={{ fontSize: 38, fontStyle: "italic", color: "#efe7da", marginTop: 8 }}>
          Atesin ve denizin bulustugu yer.
        </div>
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#9d8f80", marginTop: 34 }}>
          SARIYER · ISTANBUL
        </div>
      </div>
    ),
    { ...size }
  );
}
