import { useEffect, useRef } from "react";
import Reveal from "../Reveal";

const BENTO_ITEMS = [
    {
        title: "Bahan Segar Pilihan",
        description: "Ikan tenggiri segar setiap hari, tanpa pengawet.",
        image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&h=800&fit=crop&q=80",
        span: "md:col-span-2 md:row-span-2",
        textSize: "text-2xl sm:text-3xl",
    },
    {
        title: "Bumbu Rahasia",
        description: "Saus kacang kental racikan turun-temurun.",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop&q=80",
        span: "md:col-span-1 md:row-span-1",
        textSize: "text-xl",
    },
    {
        title: "Kerupuk Renyah",
        description: "Pelengkap yang bikin nagih setiap gigitan.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&q=80",
        span: "md:col-span-1 md:row-span-1",
        textSize: "text-xl",
    },
    {
        title: "Suasana Hangat",
        description: "Tempat nyaman untuk menikmati makanan terbaik.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop&q=80",
        span: "md:col-span-2 md:row-span-1",
        textSize: "text-xl sm:text-2xl",
    },
];

export default function BentoGrid() {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        let cleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                const cards = grid.querySelectorAll(".bento-card");
                const images = grid.querySelectorAll(".bento-image");

                // Reveal cards
                gsap.fromTo(
                    cards,
                    {
                        opacity: 0,
                        y: 80,
                        scale: 0.95,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: grid,
                            start: "top 80%",
                        },
                    }
                );

                // Parallax images
                images.forEach((img) => {
                    gsap.to(img, {
                        y: "15%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: img.parentElement,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    });
                });

                cleanup = () => {
                    ScrollTrigger.getAll().forEach((t) => {
                        if (t.trigger === grid) t.kill();
                    });
                };
            });
        });

        return () => cleanup?.();
    }, []);

    return (
        <section id="menu" className="relative overflow-hidden py-24 sm:py-32">
            <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
                {/* Header */}
                <div className="mb-16 flex items-center gap-3">
                    <Reveal direction="right">
                        <div className="h-[2px] w-10 bg-accent" />
                    </Reveal>
                    <Reveal direction="left" delay={0.2}>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-warm-400">
                            Menu Kami
                        </span>
                    </Reveal>
                </div>

                {/* Grid */}
                <div
                    ref={gridRef}
                    className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[280px] md:grid-cols-4"
                >
                    {BENTO_ITEMS.map((item, i) => (
                        <div key={i} className={`bento-card relative overflow-hidden group ${item.span}`}>
                            {/* Image Container for Parallax */}
                            <div className="absolute inset-0 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="bento-image absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                            </div>

                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-warm-950/90 via-warm-950/30 to-transparent" />

                            {/* Content */}
                            <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                                <h3
                                    className={`font-display ${item.textSize} font-bold tracking-tight text-warm-100`}
                                >
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm text-warm-300/80 sm:text-base">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
