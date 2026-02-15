import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";

const NAV_LINKS = [
    { label: "Tentang", href: "#tentang" },
    { label: "Menu", href: "#menu" },
    { label: "Cerita", href: "#cerita" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Pesan", href: "#pesan" },
];

const SOCIALS = [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "WhatsApp", href: "#" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = useCallback(() => {
        if (isAnimating) return;
        setIsAnimating(true);

        if (!isOpen) {
            setIsOpen(true);
            document.body.style.overflow = "hidden";

            setTimeout(() => {
                if (linksRef.current) {
                    import("gsap").then(({ gsap }) => {
                        const links = linksRef.current!.querySelectorAll(".menu-link-item");
                        gsap.fromTo(
                            links,
                            { y: 80, opacity: 0, rotateX: -15 },
                            {
                                y: 0,
                                opacity: 1,
                                rotateX: 0,
                                duration: 0.6,
                                stagger: 0.08,
                                ease: "power3.out",
                                onComplete: () => setIsAnimating(false),
                            }
                        );

                        gsap.fromTo(
                            ".menu-social-item",
                            { y: 30, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.5,
                                stagger: 0.05,
                                ease: "power2.out",
                                delay: 0.4,
                            }
                        );
                    });
                }
            }, 100);
        } else {
            import("gsap").then(({ gsap }) => {
                if (linksRef.current) {
                    const links = linksRef.current.querySelectorAll(".menu-link-item");
                    gsap.to(links, {
                        y: -40,
                        opacity: 0,
                        duration: 0.3,
                        stagger: 0.04,
                        ease: "power2.in",
                    });
                }

                gsap.to(".menu-social-item", {
                    y: -20,
                    opacity: 0,
                    duration: 0.2,
                    stagger: 0.03,
                    ease: "power2.in",
                });

                setTimeout(() => {
                    setIsOpen(false);
                    setIsAnimating(false);
                    document.body.style.overflow = "";
                }, 500);
            });
        }
    }, [isOpen, isAnimating]);

    const handleLinkClick = useCallback(
        (href: string) => {
            toggleMenu();
            setTimeout(() => {
                const el = document.querySelector(href);
                if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 600);
        },
        [toggleMenu]
    );

    return (
        <>
            {/* Navbar Bar */}
            <nav
                className={`fixed top-0 left-0 right-0 z-[1001] flex items-center justify-between px-6 py-4 transition-all duration-500 sm:px-10 ${isScrolled && !isOpen
                    ? "bg-warm-950/80 backdrop-blur-xl shadow-lg shadow-warm-950/50"
                    : "bg-transparent"
                    }`}
            >
                {/* Logo */}
                <a href="/" className="relative z-[110] flex items-center gap-2">
                    <span className="font-display text-xl font-bold tracking-tight text-warm-100 sm:text-2xl">
                        Batagor
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight text-accent sm:text-2xl">
                        .
                    </span>
                </a>

                {/* Menu Button */}
                <button
                    onClick={toggleMenu}
                    className="relative z-[1000] flex flex-col items-center justify-center gap-[6px] p-2"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`block h-[2px] w-7 bg-warm-100 transition-all duration-500 ${isOpen ? "translate-y-[8px] rotate-45" : ""
                            }`}
                    />
                    <span
                        className={`block h-[2px] w-7 bg-warm-100 transition-all duration-500 ${isOpen ? "opacity-0 scale-x-0" : ""
                            }`}
                    />
                    <span
                        className={`block h-[2px] w-7 bg-warm-100 transition-all duration-500 ${isOpen ? "-translate-y-[8px] -rotate-45" : ""
                            }`}
                    />
                </button>
            </nav>

            {/* Fullscreen Menu Overlay */}
            {isOpen &&
                createPortal(
                    <div
                        ref={menuRef}
                        className="menu-open fixed inset-0 z-[999] bg-warm-950 grain-overlay"
                    >
                        <div className="flex h-full flex-col justify-between px-8 pt-28 pb-12 sm:px-16 md:px-24">
                            {/* Nav Links */}
                            <div ref={linksRef} className="flex flex-col gap-2">
                                {NAV_LINKS.map((link, i) => (
                                    <div
                                        key={link.label}
                                        className="menu-link-item overflow-hidden"
                                    >
                                        <button
                                            onClick={() => handleLinkClick(link.href)}
                                            className="nav-link group flex items-center gap-4 py-2 text-left"
                                        >
                                            <span className="font-display text-sm font-medium tabular-nums text-warm-600 transition-colors group-hover:text-accent">
                                                0{i + 1}
                                            </span>
                                            <span className="font-display text-5xl font-bold tracking-tight text-warm-200 transition-all duration-500 group-hover:text-accent group-hover:translate-x-4 sm:text-7xl md:text-8xl">
                                                {link.label}
                                            </span>
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom: Socials & Contact */}
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                                <div className="flex gap-6">
                                    {SOCIALS.map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            className="menu-social-item text-sm font-medium text-warm-500 transition-colors hover:text-accent"
                                        >
                                            {s.label}
                                        </a>
                                    ))}
                                </div>

                                <div className="menu-social-item">
                                    <p className="text-sm text-warm-600">
                                        Jl. Sekeloa, Coblong, Kota Bandung
                                    </p>
                                    <p className="text-sm font-medium text-warm-400">
                                        hello@batagorpelangi.id
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
