import React from "react";

export default function Features() {
    return (
        <section id="pesan" className="relative flex min-h-screen flex-col items-center py-32 px-6">
            <div className="pointer-events-none absolute inset-0 bg-stone-950" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-amber-950/20 to-transparent" />

            <div className="relative z-10 mx-auto max-w-5xl text-center">
                <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl">
                    Kualitas yang <span className="text-amber-500 italic decoration-orange-400/30 underline decoration-wavy decoration-2 underline-offset-8">Berbicara</span>
                </h2>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
                    <div className="group rounded-3xl border border-stone-800 bg-stone-900/40 p-8 backdrop-blur-sm transition-colors hover:border-amber-700/40 hover:bg-stone-900/80">
                        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform duration-300">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        </div>
                        <h3 className="mb-3 font-display text-2xl font-bold text-white">Bahan Premium</h3>
                        <p className="text-lg leading-relaxed text-stone-400">Kami hanya menggunakan ikan tenggiri segar pilihan tanpa campuran bahan pengawet.</p>
                    </div>

                    <div className="group rounded-3xl border border-stone-800 bg-stone-900/40 p-8 backdrop-blur-sm transition-colors hover:border-amber-700/40 hover:bg-stone-900/80">
                        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform duration-300">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="mb-3 font-display text-2xl font-bold text-white">Digoreng Dadakan</h3>
                        <p className="text-lg leading-relaxed text-stone-400">Selalu disajikan hangat. Renyah maksimal karena digoreng saat Anda memesan.</p>
                    </div>

                    <div className="group rounded-3xl border border-stone-800 bg-stone-900/40 p-8 backdrop-blur-sm transition-colors hover:border-amber-700/40 hover:bg-stone-900/80">
                        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform duration-300">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </div>
                        <h3 className="mb-3 font-display text-2xl font-bold text-white">Bumbu Legendaris</h3>
                        <p className="text-lg leading-relaxed text-stone-400">Saus kacang kental dengan racikan rempah rahasia yang gurih, pedas, dan manis pas.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
