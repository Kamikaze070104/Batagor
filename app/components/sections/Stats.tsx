import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";

interface StatItem {
    value: number;
    suffix: string;
    label: string;
}

const STATS: StatItem[] = [
    { value: 90, suffix: "+", label: "Review Google" },
    { value: 4.6, suffix: "", label: "Rating Bintang" },
    { value: 10, suffix: "+", label: "Tahun Berdiri" }, // Estimate
    { value: 1000, suffix: "+", label: "Pelanggan Senang" },
];

function formatNumber(n: number): string {
    if (n >= 1000) return Math.floor(n / 1000) + "K";
    if (n % 1 !== 0) return n.toFixed(1);
    return String(Math.floor(n));
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let cleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                ScrollTrigger.create({
                    trigger: el,
                    start: "top 85%",
                    onEnter: () => {
                        if (hasAnimated.current) return;
                        hasAnimated.current = true;

                        const obj = { val: 0 };
                        gsap.to(obj, {
                            val: target,
                            duration: 2,
                            ease: "power2.out",
                            onUpdate: () => {
                                setCount(obj.val);
                            },
                        });
                    },
                });

                cleanup = () => {
                    ScrollTrigger.getAll().forEach((t) => {
                        if (t.trigger === el) t.kill();
                    });
                };
            });
        });

        return () => cleanup?.();
    }, [target]);

    return (
        <span ref={ref} className="count-up font-display text-5xl font-extrabold tracking-tight text-warm-100 sm:text-6xl md:text-7xl">
            {formatNumber(count)}
            <span className="text-accent">{suffix}</span>
        </span>
    );
}

export default function Stats() {
    return (
        <section
            className="relative overflow-hidden border-y border-warm-800/30 py-24 sm:py-32"
        >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(232,168,73,0.05)_0%,_transparent_70%)]" />

            <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0">
                    {STATS.map((stat, i) => (
                        <div
                            key={i}
                            className={`flex flex-col items-center text-center ${i > 0 ? "md:border-l md:border-warm-800/30" : ""
                                }`}
                        >
                            {i > 0 && (
                                <Reveal delay={i * 0.1} direction="up" className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-full">
                                    <div className="h-16 w-[1px] bg-warm-800/30" />
                                </Reveal>
                            )}
                            <Reveal delay={i * 0.15} direction="up" scale={0.5}>
                                <CountUp target={stat.value} suffix={stat.suffix} />
                            </Reveal>
                            <Reveal delay={i * 0.15 + 0.1} direction="up">
                                <span className="mt-3 text-sm font-medium uppercase tracking-widest text-warm-500">
                                    {stat.label}
                                </span>
                            </Reveal>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
