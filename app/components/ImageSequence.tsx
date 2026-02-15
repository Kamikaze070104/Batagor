import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 240;
const SCROLL_DISTANCE = 5000;

function getFrameSrc(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `/sequence/ezgif-frame-${num}.jpg`;
}

export default function ImageSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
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

                const tween = gsap.to(frameRef.current, {
                    value: FRAME_COUNT - 1,
                    snap: "value",
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: `+=${SCROLL_DISTANCE}`,
                        scrub: 0.5,
                        pin: true,
                        anticipatePin: 1,
                    },
                    onUpdate: () => {
                        drawFrame(frameRef.current.value);
                    },
                });

                gsapCleanup = () => {
                    tween.kill();
                    ScrollTrigger.getAll().forEach((t) => t.kill());
                };
            });
        });

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            gsapCleanup?.();
        };
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-black">
            {/* Loading overlay */}
            {!isLoaded && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-stone-950">
                    <div className="relative w-48 h-1 overflow-hidden rounded-full bg-stone-800">
                        <div
                            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-300 ease-out"
                            style={{ width: `${loadProgress}%` }}
                        />
                    </div>
                    <p className="mt-4 text-sm font-medium tracking-widest text-stone-500 uppercase">
                        Loading {loadProgress}%
                    </p>
                </div>
            )}

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className={`block w-full h-full transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
                    }`}
            />
        </div>
    );
}
