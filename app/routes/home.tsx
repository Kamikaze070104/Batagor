import type { Route } from "./+types/home";
import { lazy, Suspense, useState, useCallback } from "react";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";

// Lazy load heavy components
const LenisProvider = lazy(() => import("../components/LenisProvider"));
const SequenceScroll = lazy(() => import("../components/SequenceScroll"));
const About = lazy(() => import("../components/sections/About"));
const BentoGrid = lazy(() => import("../components/sections/BentoGrid"));
const Stats = lazy(() => import("../components/sections/Stats"));
const Testimonials = lazy(() => import("../components/sections/Testimonials"));
const CTASection = lazy(() => import("../components/sections/CTASection"));
const Footer = lazy(() => import("../components/sections/Footer"));

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Batagor Pelangi — Renyah, Gurih, Istimewa" },
    {
      name: "description",
      content:
        "Rasakan sensasi Batagor Pelangi yang renyah di luar, lembut di dalam. Dibuat dari ikan tenggiri asli dengan bumbu kacang spesial yang menggugah selera.",
    },
    { property: "og:title", content: "Batagor Pelangi — Renyah, Gurih, Istimewa" },
    {
      property: "og:description",
      content:
        "Rasakan sensasi Batagor Pelangi yang renyah di luar, lembut di dalam. Dibuat dari ikan tenggiri asli dengan bumbu kacang spesial yang menggugah selera.",
    },
    { property: "og:type", content: "website" },
    { name: "theme-color", content: "#0d0a06" },
  ];
}

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleProgress = useCallback((progress: number) => {
    setLoadProgress(progress);
  }, []);

  const handleComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <Suspense fallback={<Preloader progress={0} isComplete={false} />}>
      <LenisProvider>
        <main className="bg-warm-950 text-warm-100 font-sans">
          {/* Preloader */}
          <Preloader progress={loadProgress} isComplete={isLoaded} />

          {/* Navbar (always visible) */}
          <Navbar />

          {/* Hero — Scrollytelling Image Sequence */}
          <SequenceScroll
            onLoadProgress={handleProgress}
            onLoadComplete={handleComplete}
          />

          {/* Post-hero content */}
          <div className="relative z-10">
            {/* Gradient transition from hero to content */}
            <div className="h-[30vh] bg-gradient-to-b from-transparent via-warm-950/80 to-warm-950" />

            {/* About */}
            <div className="bg-warm-950">
              <About />
            </div>

            {/* Bento Grid */}
            <BentoGrid />

            {/* Stats */}
            <Stats />

            {/* Testimonials */}
            <Testimonials />

            {/* CTA */}
            <CTASection />

            {/* Footer */}
            <Footer />
          </div>
        </main>
      </LenisProvider>
    </Suspense>
  );
}
