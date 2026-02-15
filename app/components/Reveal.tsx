
import { useEffect, useRef } from "react";

interface RevealProps {
    children: React.ReactNode;
    direction?: "up" | "down" | "left" | "right" | "none";
    delay?: number;
    duration?: number;
    className?: string;
    blur?: boolean;
    triggerOnce?: boolean;
    scale?: number; // Starting scale (e.g. 0.8 for pop-in)
}

export default function Reveal({
    children,
    direction = "up",
    delay = 0,
    duration = 0.8,
    className = "",
    blur = false,
    triggerOnce = true,
    scale = 1,
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        let cleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                let x = 0;
                let y = 0;

                switch (direction) {
                    case "up":
                        y = 60;
                        break;
                    case "down":
                        y = -60;
                        break;
                    case "left":
                        x = 60;
                        break;
                    case "right":
                        x = -60;
                        break;
                }

                gsap.fromTo(
                    el,
                    {
                        opacity: 0,
                        x,
                        y,
                        scale, // Animate from this scale
                        filter: blur ? "blur(10px)" : "blur(0px)",
                    },
                    {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        filter: "blur(0px)",
                        duration,
                        delay,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: triggerOnce
                                ? "play none none none"
                                : "play none none reverse",
                        },
                    }
                );

                cleanup = () => {
                    ScrollTrigger.getAll().forEach((t) => {
                        if (t.trigger === el) t.kill();
                    });
                };
            });
        });

        return () => cleanup?.();
    }, [direction, delay, duration, blur, triggerOnce]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
