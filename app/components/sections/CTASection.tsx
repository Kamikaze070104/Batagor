import { useEffect, useRef } from "react";
import MagneticButton from "../MagneticButton";
import Reveal from "../Reveal";

export default function CTASection() {
    return (
        <section
            id="pesan"
            className="relative overflow-hidden py-32 sm:py-44"
        >
            {/* Animated gradient BG */}
            <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-warm-900 via-warm-950 to-warm-800 opacity-60" />

            {/* Radial glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(232,168,73,0.12)_0%,_transparent_60%)]" />

            {/* Grain */}
            <div className="absolute inset-0 grain-overlay pointer-events-none" />

            {/* Top border glow */}
            <div className="absolute top-0 left-1/2 h-[1px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
                <Reveal direction="down">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-accent/80">
                        Siap Mencoba?
                    </p>
                </Reveal>

                <Reveal direction="up" delay={0.1} scale={0.9}>
                    <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-warm-100 sm:text-6xl md:text-7xl lg:text-8xl">
                        Satu Gigitan,
                        <br />
                        <span className="bg-gradient-to-r from-accent via-warm-300 to-accent bg-clip-text text-transparent">
                            Langsung Jatuh Cinta.
                        </span>
                    </h2>
                </Reveal>

                <Reveal direction="up" delay={0.2}>
                    <p className="mx-auto mt-6 max-w-xl text-base text-warm-400 sm:text-lg">
                        Pesan Batagor Pelangi sekarang dan rasakan sendiri perpaduan
                        rasa yang membuat ribuan orang ketagihan.
                    </p>
                </Reveal>

                <Reveal direction="up" delay={0.3}>
                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <MagneticButton href="#" className="text-lg px-12 py-6">
                            <span className="font-bold tracking-wide">PESAN SEKARANG</span>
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

                        <a
                            href="#"
                            className="group flex items-center gap-2 text-sm font-medium text-warm-400 transition-colors hover:text-accent"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Hubungi Kami
                            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
