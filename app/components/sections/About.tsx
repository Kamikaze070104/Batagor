import { useEffect, useRef } from "react";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const badge = badgeRef.current;
        if (!section || !badge) return;

        let cleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                // Parallax for badge
                gsap.to(badge, {
                    y: -50,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                });

                cleanup = () => {
                    ScrollTrigger.getAll().forEach((t) => {
                        if (t.trigger === section) t.kill();
                    });
                };
            });
        });

        return () => cleanup?.();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="tentang"
            className="relative overflow-hidden py-32 sm:py-40 md:py-52"
        >
            {/* Background grain */}
            <div className="absolute inset-0 grain-overlay pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10">
                {/* Badge */}
                <div ref={badgeRef} className="mb-8 flex items-center gap-3">
                    <Reveal direction="right" duration={1}>
                        <div className="h-[2px] w-10 origin-left bg-accent" />
                    </Reveal>
                    <Reveal direction="left" duration={1} delay={0.2}>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-warm-400">
                            Tentang Kami
                        </span>
                    </Reveal>
                </div>

                {/* Main text reveal */}
                <TextReveal
                    text="Batagor Pelangi lahir dari kecintaan mendalam terhadap kuliner Bandung. Setiap potong kami buat dengan hati, menggunakan ikan tenggiri pilihan dan bumbu kacang racikan tiga generasi."
                    className="text-3xl font-bold leading-snug tracking-tight text-warm-100 sm:text-4xl md:text-5xl lg:text-6xl"
                />

                {/* Bottom detail */}
                <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 md:mt-24">
                    <Reveal delay={0.2} direction="up" blur>
                        <p className="text-lg leading-relaxed text-warm-400 sm:text-xl">
                            Kami percaya makanan terbaik adalah yang dibuat dari bahan berkualitas, dimasak dengan teknik tepat, dan disajikan dengan cinta.
                        </p>
                    </Reveal>
                    <Reveal delay={0.4} direction="up" blur>
                        <p className="text-lg leading-relaxed text-warm-400 sm:text-xl">
                            Dari gerobak sederhana di pinggir jalan Bandung, kini Batagor Pelangi hadir untuk semua pecinta kuliner nusantara.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
