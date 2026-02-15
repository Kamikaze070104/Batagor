import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 240;
const SCROLL_DISTANCE = 5000;

function getFrameSrc(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `/sequence/ezgif-frame-${num}.jpg`;
}

interface ImageSequenceProps {
    children?: React.ReactNode;
}

export default function ImageSequence({ children }: ImageSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameRef = useRef({ value: 0 });
    const [loadProgress, setLoadProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload all images
    useEffect(() => {
        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.onload = () => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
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

    // Set up GSAP ScrollTrigger after images are loaded
    useEffect(() => {
        if (!isLoaded) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const images = imagesRef.current;

        // Set canvas dimensions
        function resizeCanvas() {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame(frameRef.current.value);
        }

        function drawFrame(frameIndex: number) {
            if (!ctx || !canvas) return;
            const index = Math.min(Math.round(frameIndex), FRAME_COUNT - 1);
            const img = images[index];
            if (!img) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Cover fit: maintain aspect ratio, fill canvas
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
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        // Dynamic import GSAP (client-only)
        let gsapCleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: `+=${SCROLL_DISTANCE}`,
                        scrub: 0.5,
                        pin: true,
                        anticipatePin: 1,
                    },
                });

                // Frame animation
                timeline.to(frameRef.current, {
                    value: FRAME_COUNT - 1,
                    snap: "value",
                    ease: "none",
                    onUpdate: () => {
                        drawFrame(frameRef.current.value);
                    },
                });

                // Overlay fade out animation (fades out in the first 10% of scroll)
                if (overlayRef.current && children) {
                    gsap.to(overlayRef.current, {
                        opacity: 0,
                        y: -50,
                        ease: "power2.in",
                        scrollTrigger: {
                            trigger: container,
                            start: "top top",
                            end: "+=500", // Fade out quickly
                            scrub: true,
                        },
                    });
                }

                gsapCleanup = () => {
                    timeline.kill();
                    ScrollTrigger.getAll().forEach((t) => t.kill());
                };
            });
        });

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            gsapCleanup?.();
        };
    }, [isLoaded, children]);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-black">
            {/* Loading overlay */}
            {!isLoaded && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-stone-950">
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-800 border-t-amber-500"></div>
                        <p className="font-display text-xl font-bold text-stone-500 tracking-widest uppercase">
                            Memuat {loadProgress}%
                        </p>
                    </div>
                </div>
            )}

            {/* Hero Overlay Content */}
            <div
                ref={overlayRef}
                className={`absolute inset-0 z-30 flex items-center justify-center transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
                    }`}
            >
                {children}
            </div>

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className={`block w-full h-full transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
                    }`}
            />

            {/* Scroll indicator overlay (optional, separate from children if needed, but here part of layout) */}
        </div>
    );
}
