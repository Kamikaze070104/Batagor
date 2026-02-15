import { useEffect, useRef, useState, useCallback } from "react";
import Reveal from "../Reveal";

const TESTIMONIALS = [
    {
        quote: "Rasanya enak banget, bumbu kacangnya melimpah dan gurih. Teksturnya pas, nggak keras.",
        name: "Siti Aminah",
        role: "Local Guide",
        rating: 5,
    },
    {
        quote: "Batagornya juara! Kemasannya rapi dan bersih. Penjualnya juga ramah. Wajib coba kalau ke Sekeloa.",
        name: "Budi Santoso",
        role: "Pelanggan GoFood",
        rating: 5,
    },
    {
        quote: "Porsi kenyang harga mahasiswa. Ikan tenggirinya kerasa banget, bukan cuma tepung. Recommended!",
        name: "Dewi Kartika",
        role: "Mahasiswa UNPAD",
        rating: 5,
    },
    {
        quote: "Suasananya tenang buat makan di tempat. Batagor kuahnya juga segar. Top markotop!",
        name: "Rizky Firmansyah",
        role: "Warga Sekeloa",
        rating: 5,
    },
    {
        quote: "Sering pesan buat acara kantor, nggak pernah mengecewakan. Tetap hangat sampai tujuan.",
        name: "Lina Marlina",
        role: "Admin Kantor",
        rating: 5,
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const goTo = useCallback(
        (index: number) => {
            if (isTransitioning) return;
            setIsTransitioning(true);

            // Animate out
            import("gsap").then(({ gsap }) => {
                gsap.to(".testimonial-content", {
                    opacity: 0,
                    y: -30,
                    duration: 0.4,
                    ease: "power2.in",
                    onComplete: () => {
                        setCurrentIndex(index);
                        // Animate in
                        gsap.fromTo(
                            ".testimonial-content",
                            { opacity: 0, y: 30 },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.5,
                                ease: "power2.out",
                                onComplete: () => setIsTransitioning(false),
                            }
                        );
                    },
                });
            });
        },
        [isTransitioning]
    );

    const next = useCallback(() => {
        goTo((currentIndex + 1) % TESTIMONIALS.length);
    }, [currentIndex, goTo]);

    // Autoplay
    useEffect(() => {
        intervalRef.current = setInterval(next, 5000);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [next]);

    const testimonial = TESTIMONIALS[currentIndex];

    return (
        <section
            ref={sectionRef}
            id="testimoni"
            className="relative flex min-h-screen items-center overflow-hidden py-24 sm:py-32"
        >
            {/* Ambient bg */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(232,168,73,0.06)_0%,_transparent_60%)]" />
            <div className="absolute inset-0 grain-overlay pointer-events-none" />

            <div className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-10">
                {/* Header */}
                <div className="mb-16 flex items-center gap-3">
                    <Reveal direction="right">
                        <div className="h-[2px] w-10 bg-accent" />
                    </Reveal>
                    <Reveal direction="left" delay={0.2}>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-warm-400">
                            Testimoni
                        </span>
                    </Reveal>
                </div>

                {/* Quote Content */}
                <Reveal direction="up" duration={1} blur>
                    <div className="testimonial-content">
                        {/* Stars */}
                        <div className="mb-8 flex gap-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <svg
                                    key={i}
                                    className="h-5 w-5 text-accent"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>

                        {/* Quote */}
                        <blockquote className="font-display text-3xl font-bold leading-snug tracking-tight text-warm-100 sm:text-4xl md:text-5xl lg:text-6xl">
                            &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>

                        {/* Author */}
                        <div className="mt-10 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 font-display text-lg font-bold text-accent">
                                {testimonial.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-display text-lg font-bold text-warm-200">
                                    {testimonial.name}
                                </p>
                                <p className="text-sm text-warm-500">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* Navigation dots */}
                <Reveal delay={0.4} direction="up">
                    <div className="mt-16 flex items-center gap-3">
                        {TESTIMONIALS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => goTo(i)}
                                className={`h-2 rounded-full transition-all duration-500 ${i === currentIndex
                                    ? "w-10 bg-accent"
                                    : "w-2 bg-warm-700 hover:bg-warm-500"
                                    }`}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}

                        {/* Counter */}
                        <span className="ml-auto font-display text-sm tabular-nums text-warm-600">
                            {String(currentIndex + 1).padStart(2, "0")} /{" "}
                            {String(TESTIMONIALS.length).padStart(2, "0")}
                        </span>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
