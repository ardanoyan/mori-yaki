import Image from "next/image";
import Link from "next/link";
import hero from "@/public/assets/gallery/interior-counter-flowers.jpeg";

/**
 * Phase 1 placeholder home. Verifies tokens, fonts, smooth scroll, and the
 * Header/Footer/MobileBar shell render correctly. Phase 2 replaces this with
 * the full prototype port (Hero video, Marquee, ConceptDuo, SignatureGrid...).
 */
export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <Image
          src={hero}
          alt=""
          fill
          priority
          placeholder="blur"
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sumi via-sumi/70 to-sumi/30" />

        <div className="wrap relative">
          <p className="font-jp text-2xl text-ember-core/80">森焼</p>
          <h1 className="mt-4 max-w-[14ch] font-display text-5xl font-light leading-[0.95] text-washi md:text-8xl">
            Ateşin ruhu, <span className="text-ember text-glow">doğanın</span> sesi.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ash">
            Sarıyer'de robata ateşi ve usta eli sushi. Ocakbaşı samimiyeti,
            közün karakteri.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/rezervasyon"
              className="rounded-full bg-ember px-7 py-3 text-sm font-semibold text-sumi transition-colors hover:bg-ember-bright"
            >
              Rezervasyon
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-line px-7 py-3 text-sm font-semibold text-washi transition-colors hover:border-ember"
            >
              Menüyü gör
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <p className="max-w-2xl font-display text-2xl font-light leading-snug text-washi/90 md:text-3xl">
          Phase 1 iskelet hazır: jetonlar, fontlar, akıcı kaydırma ve
          Header / Footer / MobileBar. Tam ana sayfa portu Phase 2'de gelir.
        </p>
      </section>
    </>
  );
}
