import type { Metadata } from "next";
import { Fraunces, Manrope, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Loader from "@/components/motion/Loader";
import Ambient from "@/components/motion/Ambient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

// Display: Fraunces (variable opsz + SOFT axis), warm high-contrast serif.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body / UI: Manrope (variable weight).
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// JP accent: Shippori Mincho (kanji wordmark + category glyphs).
const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-shippori",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Mori Yaki — Robatayaki & Sushi, Sarıyer",
  description:
    "Ateşin ruhu, doğanın sesi. Sarıyer'de robata ateşi ve usta eli sushi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${manrope.variable} ${shippori.variable}`}
    >
      <body>
        <Loader />
        <Ambient />
        <SmoothScroll>
          <Header />
          <main className="pb-16 md:pb-0">{children}</main>
          <Footer />
          <MobileBar />
        </SmoothScroll>
      </body>
    </html>
  );
}
