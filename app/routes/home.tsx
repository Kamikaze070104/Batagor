import type { Route } from "./+types/home";
import { lazy, Suspense } from "react";

// Lazy load ImageSequence since it uses GSAP (client-only)
const ImageSequence = lazy(() => import("../components/ImageSequence"));

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Batagor — Scroll Experience" },
    {
      name: "description",
      content:
        "Nikmati pengalaman visual interaktif dengan scroll-driven image sequence animation.",
    },
    { property: "og:title", content: "Batagor — Scroll Experience" },
    {
      property: "og:description",
      content:
        "Nikmati pengalaman visual interaktif dengan scroll-driven image sequence animation.",
    },
    { property: "og:type", content: "website" },
    { name: "theme-color", content: "#1c1917" },
  ];
}

export default function Home() {
  return (
    <main className="bg-stone-950 text-stone-100">
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(217,119,6,0.08)_0%,_transparent_70%)]" />

        <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
          <span className="mb-6 inline-block rounded-full border border-amber-800/30 bg-amber-900/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Scroll Experience
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl md:text-8xl">
            <span className="bg-gradient-to-b from-stone-100 to-stone-400 bg-clip-text text-transparent">
              Batagor
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-stone-400 sm:text-lg">
            Scroll ke bawah untuk memulai pengalaman visual interaktif.
            Setiap gerakan scroll mengontrol alur cerita.
          </p>

          {/* Scroll indicator */}
          <div className="mt-12 flex flex-col items-center gap-2">
            <div className="h-14 w-[1px] animate-pulse bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />
            <svg
              className="h-5 w-5 animate-bounce text-amber-500/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Image Sequence Section */}
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center bg-stone-950">
            <div className="relative h-1 w-48 overflow-hidden rounded-full bg-stone-800">
              <div className="absolute inset-y-0 left-0 w-1/3 animate-pulse rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
            </div>
          </div>
        }
      >
        <ImageSequence />
      </Suspense>

      {/* After Sequence Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(217,119,6,0.06)_0%,_transparent_60%)]" />

        <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-stone-100 sm:text-5xl">
            Cerita Berlanjut
          </h2>
          <p className="mt-6 text-base leading-relaxed text-stone-400 sm:text-lg">
            Tambahkan konten di sini — portofolio, produk, narasi, atau apapun
            yang ingin kamu sampaikan setelah image sequence selesai.
          </p>
          <div className="mt-10 flex gap-4">
            <a
              href="#"
              className="rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-amber-500 hover:shadow-lg hover:shadow-amber-600/20"
            >
              Mulai Sekarang
            </a>
            <a
              href="#"
              className="rounded-full border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-300 transition-all hover:border-stone-500 hover:text-white"
            >
              Pelajari Lebih
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
