import { useRef, useCallback } from "react";

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    href?: string;
    strength?: number;
}

export default function MagneticButton({
    children,
    className = "",
    href,
    strength = 0.3,
}: MagneticButtonProps) {
    const btnRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            const btn = btnRef.current;
            if (!btn) return;

            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            import("gsap").then(({ gsap }) => {
                gsap.to(btn, {
                    x: x * strength,
                    y: y * strength,
                    duration: 0.4,
                    ease: "power2.out",
                });

                if (textRef.current) {
                    gsap.to(textRef.current, {
                        x: x * strength * 0.5,
                        y: y * strength * 0.5,
                        duration: 0.4,
                        ease: "power2.out",
                    });
                }
            });
        },
        [strength]
    );

    const handleMouseLeave = useCallback(() => {
        const btn = btnRef.current;
        if (!btn) return;

        import("gsap").then(({ gsap }) => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.3)",
            });

            if (textRef.current) {
                gsap.to(textRef.current, {
                    x: 0,
                    y: 0,
                    duration: 0.7,
                    ease: "elastic.out(1, 0.3)",
                });
            }
        });
    }, []);

    const commonProps = {
        onMouseMove: handleMouseMove,
        onMouseLeave: handleMouseLeave,
        className: `magnetic-btn group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent px-10 py-5 text-base font-bold text-warm-950 transition-colors hover:bg-accent-light ${className}`,
    };

    if (href) {
        return (
            <a
                ref={btnRef as React.RefObject<HTMLAnchorElement>}
                href={href}
                {...commonProps}
            >
                {/* Hover fill effect */}
                <span className="absolute inset-0 translate-y-full rounded-full bg-warm-100 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-y-0" />
                <span ref={textRef} className="relative z-10 flex items-center gap-2">
                    {children}
                </span>
            </a>
        );
    }

    return (
        <button
            ref={btnRef as React.RefObject<HTMLButtonElement>}
            {...commonProps}
        >
            <span className="absolute inset-0 translate-y-full rounded-full bg-warm-100 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-y-0" />
            <span ref={textRef} className="relative z-10 flex items-center gap-2">
                {children}
            </span>
        </button>
    );
}
