import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
    progress: number;
    isComplete: boolean;
}

export default function Preloader({ progress, isComplete }: PreloaderProps) {
    const [shouldHide, setShouldHide] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const counterRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isComplete) {
            // Start exit animation
            setTimeout(() => setIsExiting(true), 300);
            setTimeout(() => setShouldHide(true), 1400);
        }
    }, [isComplete]);

    useEffect(() => {
        if (isComplete && isExiting) {
            import("gsap").then(({ gsap }) => {
                const tl = gsap.timeline();

                tl.to(".preloader-text", {
                    y: -40,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: "power3.inOut",
                });

                tl.to(
                    ".preloader-bar-container",
                    {
                        scaleX: 0,
                        opacity: 0,
                        duration: 0.4,
                        ease: "power3.inOut",
                    },
                    "-=0.3"
                );

                tl.to(
                    ".preloader-bg",
                    {
                        yPercent: -100,
                        duration: 0.8,
                        ease: "power4.inOut",
                    },
                    "-=0.1"
                );
            });
        }
    }, [isComplete, isExiting]);

    if (shouldHide) return null;

    return (
        <div
            className="preloader-bg fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-warm-950"
            style={{ willChange: "transform" }}
        >
            {/* Film grain */}
            <div className="absolute inset-0 grain-overlay pointer-events-none" />

            {/* Logo mark */}
            <div className="preloader-text mb-12">
                <div className="flex items-center gap-3">
                    <div className="h-[2px] w-8 bg-accent/60" />
                    <span className="text-xs font-medium uppercase tracking-[0.3em] text-warm-400">
                        Est. 2025
                    </span>
                    <div className="h-[2px] w-8 bg-accent/60" />
                </div>
            </div>

            {/* Brand name */}
            <h1 className="preloader-text font-display text-5xl font-bold tracking-tight text-warm-100 sm:text-7xl md:text-8xl">
                Batagor
            </h1>
            <h2 className="preloader-text mt-1 font-display text-5xl font-bold tracking-tight text-accent sm:text-7xl md:text-8xl">
                Pelangi
            </h2>

            {/* Progress */}
            <div className="preloader-text mt-16 flex flex-col items-center gap-4">
                <div className="preloader-bar-container h-[2px] w-48 overflow-hidden rounded-full bg-warm-800 sm:w-64">
                    <div
                        ref={barRef}
                        className="h-full bg-gradient-to-r from-accent to-warm-300 transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <span
                    ref={counterRef}
                    className="font-display text-sm font-medium tabular-nums tracking-widest text-warm-500"
                >
                    {progress}%
                </span>
            </div>

            {/* Decorative dots */}
            <div className="preloader-text absolute bottom-12 flex gap-2">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-warm-700"
                        style={{
                            animation: `preloader-pulse 1.5s ease-in-out ${i * 0.2}s infinite`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
