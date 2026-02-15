import { useEffect, useRef } from "react";

interface TextRevealProps {
    text: string;
    className?: string;
    triggerStart?: string;
    triggerEnd?: string;
}

export default function TextReveal({
    text,
    className = "",
    triggerStart = "top 85%",
    triggerEnd = "top 20%",
}: TextRevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let cleanup: (() => void) | undefined;

        import("gsap").then(({ gsap }) => {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
                gsap.registerPlugin(ScrollTrigger);

                const chars = container.querySelectorAll(".reveal-char");

                gsap.set(chars, { opacity: 0.12 });

                gsap.to(chars, {
                    opacity: 1,
                    stagger: 0.03,
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: triggerStart,
                        end: triggerEnd,
                        scrub: 1,
                    },
                });

                cleanup = () => {
                    ScrollTrigger.getAll().forEach((t) => {
                        if (t.trigger === container) t.kill();
                    });
                };
            });
        });

        return () => cleanup?.();
    }, [text, triggerStart, triggerEnd]);

    // Split text into words, then chars
    const words = text.split(" ");

    return (
        <div ref={containerRef} className={`${className}`}>
            {words.map((word, wi) => (
                <span key={wi} className="inline-block mr-[0.25em]">
                    {word.split("").map((char, ci) => (
                        <span
                            key={`${wi}-${ci}`}
                            className="reveal-char inline-block font-display"
                            style={{ willChange: "opacity" }}
                        >
                            {char}
                        </span>
                    ))}
                </span>
            ))}
        </div>
    );
}
