import { useEffect, useRef, useState, useCallback } from "react";
import MagneticButton from "./MagneticButton";

const FRAME_COUNT = 240;

function getFrameSrc(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `/sequence/ezgif-frame-${num}.jpg`;
}

interface SequenceScrollProps {
    onLoadProgress?: (progress: number) => void;
    onLoadComplete?: () => void;
}

export default function SequenceScroll({ onLoadProgress, onLoadComplete }: SequenceScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameRef = useRef({ value: 0 });
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.onload = () => {
                loadedCount++;
                const progress = Math.round((loadedCount / FRAME_COUNT) * 100);
                onLoadProgress?.(progress);
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                    onLoadComplete?.();
                }
            };
            images.push(img);
        }

        imagesRef.current = images;

        return () => {
            images.forEach((img) => {
                img.onload = null;
            });
        };
    }, []);

    // Draw a specific frame to the canvas
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const index = Math.min(Math.max(Math.round(frameIndex), 0), FRAME_COUNT - 1);
        const img = imagesRef.current[index];
        if (!img || !img.complete) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Cover fit
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = canvas.width / canvas.height;

        let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []);

    // GSAP ScrollTrigger setup
    useEffect(() => {
        if (!isLoaded) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        // Set canvas dimensions
        function resizeCanvas() {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame(frameRef.current.value);
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        let gsapCleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                // Main image sequence timeline
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: () => "+=" + window.innerHeight * 4, // 400vh scroll distance
                        scrub: 1, // Smoother scrubbing (less jittery)
                        pin: true, // Lock the container
                        pinSpacing: true, // Push following content down
                        anticipatePin: 1, // Smoother pinning
                    },
                });

                // Frame animation
                tl.to(frameRef.current, {
                    value: FRAME_COUNT - 1,
                    ease: "none",
                    onUpdate: () => {
                        drawFrame(frameRef.current.value);
                    },
                });

                // Scale animation (Zoom effect)
                gsap.to(canvas, {
                    scale: 1.1, // Subtle zoom
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: () => "+=" + window.innerHeight * 4,
                        scrub: true,
                    },
                });

                // Text overlay animations - Distributed across the scroll
                // Title at 0% — fade out
                gsap.fromTo(
                    ".seq-title",
                    { opacity: 1, y: 0 },
                    {
                        opacity: 0,
                        y: -100,
                        ease: "power2.in",
                        scrollTrigger: {
                            trigger: container,
                            start: "top top",
                            end: "15% top",
                            scrub: true,
                        },
                    }
                );

                // Slogan 1 at 20%
                gsap.fromTo(
                    ".seq-slogan-1",
                    { opacity: 0, x: -80 },
                    {
                        opacity: 1,
                        x: 0,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "20% top",
                            end: "30% top",
                            scrub: true,
                        },
                    }
                );
                gsap.fromTo(
                    ".seq-slogan-1",
                    { opacity: 1 },
                    {
                        opacity: 0,
                        x: -40,
                        ease: "power2.in",
                        scrollTrigger: {
                            trigger: container,
                            start: "35% top",
                            end: "45% top",
                            scrub: true,
                        },
                    }
                );

                // Slogan 2 at 50%
                gsap.fromTo(
                    ".seq-slogan-2",
                    { opacity: 0, x: 80 },
                    {
                        opacity: 1,
                        x: 0,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "50% top",
                            end: "60% top",
                            scrub: true,
                        },
                    }
                );
                gsap.fromTo(
                    ".seq-slogan-2",
                    { opacity: 1 },
                    {
                        opacity: 0,
                        x: 40,
                        ease: "power2.in",
                        scrollTrigger: {
                            trigger: container,
                            start: "65% top",
                            end: "75% top",
                            scrub: true,
                        },
                    }
                );

                // CTA at 80%
                gsap.fromTo(
                    ".seq-cta",
                    { opacity: 0, y: 60, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "80% top",
                            end: "90% top",
                            scrub: true,
                        },
                    }
                );

                gsapCleanup = () => {
                    tl.kill();
                    ScrollTrigger.getAll().forEach((t) => {
                        if (
                            t.trigger === container ||
                            t.vars?.trigger === container
                        ) {
                            t.kill();
                        }
                    });
                };
            });
        });

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            gsapCleanup?.();
        };
    }, [isLoaded, drawFrame]);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden">
            {/* Canvas container */}
            <div className="absolute inset-0 w-full h-full z-0">
                <canvas
                    ref={canvasRef}
                    className={`block h-full w-full transition-opacity duration-700 will-change-transform ${isLoaded ? "opacity-100" : "opacity-0"
                        }`}
                />

                {/* Vignette overlay */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(13,10,6,0.7)_100%)]" />

                {/* === TEXT OVERLAYS === */}

                {/* Title — 0% scroll (Centered) */}
                <div className="seq-title pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="h-[1px] w-8 bg-accent/50" />
                        <span className="text-xs font-medium uppercase tracking-[0.3em] text-warm-300/80">
                            Renyah • Gurih • Istimewa
                        </span>
                        <div className="h-[1px] w-8 bg-accent/50" />
                    </div>
                    <h1 className="font-display text-6xl font-extrabold leading-[0.9] tracking-tight text-white drop-shadow-2xl sm:text-8xl md:text-9xl">
                        Batagor
                        <span className="block bg-gradient-to-r from-accent via-warm-300 to-accent bg-clip-text text-transparent">
                            Pelangi
                        </span>
                    </h1>
                    <p className="mt-6 max-w-md text-base font-medium text-warm-300/80 sm:text-lg md:max-w-lg md:text-xl">
                        Perpaduan sempurna ikan tenggiri segar dan bumbu kacang warisan keluarga
                    </p>

                    {/* Scroll indicator */}
                    <div className="absolute bottom-12 flex flex-col items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-warm-400/60">
                            Scroll
                        </span>
                        <div className="h-12 w-[1px] overflow-hidden rounded-full bg-warm-700/40">
                            <div className="h-full w-full animate-scroll-line bg-accent/60" />
                        </div>
                    </div>
                </div>

                {/* Slogan 1 — 30% scroll (Left aligned) */}
                <div className="seq-slogan-1 pointer-events-none absolute inset-0 flex items-center opacity-0">
                    <div className="max-w-xl px-8 sm:px-16 md:px-24">
                        <div className="mb-4 h-[2px] w-12 bg-accent" />
                        <p className="font-display text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
                            Digoreng dadakan,
                            <span className="block text-accent">
                                renyah sempurna.
                            </span>
                        </p>
                        <p className="mt-4 max-w-sm text-base text-warm-300/70 sm:text-lg">
                            Setiap potong digoreng saat kamu pesan. Tak ada yang lebih fresh.
                        </p>
                    </div>
                </div>

                {/* Slogan 2 — 60% scroll (Right aligned) */}
                <div className="seq-slogan-2 pointer-events-none absolute inset-0 flex items-center justify-end opacity-0">
                    <div className="max-w-xl px-8 text-right sm:px-16 md:px-24">
                        <div className="mb-4 ml-auto h-[2px] w-12 bg-accent" />
                        <p className="font-display text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
                            Bumbu kacang
                            <span className="block text-accent">
                                legendaris.
                            </span>
                        </p>
                        <p className="mt-4 ml-auto max-w-sm text-base text-warm-300/70 sm:text-lg">
                            Racikan rempah rahasia tiga generasi. Gurih, pedas, manis — pas.
                        </p>
                    </div>
                </div>

                {/* CTA — 90% scroll (Centered) */}
                <div className="seq-cta pointer-events-auto absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-warm-400">
                        Sudah lapar?
                    </p>
                    <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
                        Pesan
                        <span className="text-accent"> Sekarang</span>
                    </h2>
                    <p className="mt-4 mb-8 max-w-md text-base text-warm-300/70 sm:text-lg">
                        Nikmati Batagor Pelangi, langsung dari dapur ke meja kamu.
                    </p>
                    <MagneticButton href="#pesan" className="text-lg">
                        <span className="font-bold tracking-wide">PESAN BATAGOR</span>
                        <svg
                            className="h-5 w-5 transition-transform group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    </MagneticButton>
                </div>
            </div>
        </div>
    );
}
