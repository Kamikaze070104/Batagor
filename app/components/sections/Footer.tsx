import Reveal from "../Reveal";
import {
    Map,
    MapMarker,
    MarkerContent,
    MarkerPopup,
    MapControls,
} from "~/components/ui/map";

export default function Footer() {
    return (
        <footer className="relative border-t border-warm-800/30 bg-warm-950">
            {/* Top glow line */}
            <div className="absolute top-0 left-1/2 h-[1px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

            <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Reveal>
                            <div className="flex items-center gap-1">
                                <span className="font-display text-2xl font-bold tracking-tight text-warm-100">
                                    Batagor
                                </span>
                                <span className="font-display text-2xl font-bold tracking-tight text-accent">
                                    Pelangi
                                </span>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-4 max-w-sm text-sm leading-relaxed text-warm-500">
                                Renyah, gurih, istimewa. Dibuat dengan cinta dan bahan
                                pilihan sejak 2015. Rasakan perbedaannya di setiap
                                gigitan.
                            </p>
                        </Reveal>

                        {/* Socials */}
                        <div className="mt-6 flex gap-4">
                            {["Instagram", "TikTok", "WhatsApp"].map((social, i) => (
                                <Reveal key={social} delay={0.2 + i * 0.1} direction="up">
                                    <a
                                        href="#"
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-warm-800/50 text-warm-500 transition-all hover:border-accent/50 hover:text-accent hover:scale-110"
                                    >
                                        <span className="text-xs font-bold">
                                            {social.charAt(0)}
                                        </span>
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <Reveal delay={0.1}>
                            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-warm-400">
                                Menu
                            </h4>
                        </Reveal>
                        <ul className="flex flex-col gap-3">
                            {["Batagor Original", "Batagor Spesial", "Batagor Jumbo", "Paket Keluarga", "Minuman"].map(
                                (item, i) => (
                                    <li key={item}>
                                        <Reveal delay={0.2 + i * 0.05} direction="left">
                                            <a
                                                href="#"
                                                className="text-sm text-warm-500 transition-colors hover:text-warm-200"
                                            >
                                                {item}
                                            </a>
                                        </Reveal>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <Reveal delay={0.2}>
                            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-warm-400">
                                Kontak
                            </h4>
                        </Reveal>
                        <ul className="flex flex-col gap-3 text-sm text-warm-500">
                            {[
                                "Jl. Sekeloa, Coblong",
                                "Kota Bandung, Jawa Barat",
                                "+62 812 3456 7890", // Placeholder phone as real one wasn't found
                                "hello@batagorpelangi.id"
                            ].map((text, i) => (
                                <li key={i} className={i > 1 ? "text-warm-300" : ""}>
                                    <Reveal delay={0.3 + i * 0.05} direction="left">
                                        {text}
                                    </Reveal>
                                </li>
                            ))}
                        </ul>

                        <Reveal delay={0.4} className="mt-8">
                            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-warm-400">
                                Jam Buka
                            </h4>
                            <p className="text-sm text-warm-500">
                                Setiap hari, 15:00 — 23:00
                            </p>
                        </Reveal>
                    </div>
                </div>

                {/* Map Section */}
                <div className="mt-12 rounded-2xl border border-warm-800/30 overflow-hidden">
                    <Reveal delay={0.3}>
                        <div className="h-80 w-full relative">
                            <Map
                                center={[107.6186, -6.8904]}
                                zoom={15}
                                mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
                                scrollZoom={false}
                            >
                                <MapControls position="top-right" />
                                <MapMarker longitude={107.6186} latitude={-6.8904}>
                                    <MarkerContent />
                                    <MarkerPopup>
                                        <div className="p-2 min-w-[150px]">
                                            <h3 className="font-bold text-warm-950">Batagor Pelangi</h3>
                                            <p className="text-xs text-warm-700">Jl. Sekeloa, Bandung</p>
                                        </div>
                                    </MarkerPopup>
                                </MapMarker>
                            </Map>
                        </div>
                    </Reveal>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-warm-800/20 pt-8 sm:flex-row">
                    <Reveal delay={0.5}>
                        <p className="text-xs text-warm-700">
                            &copy; {new Date().getFullYear()} Batagor Pelangi. All
                            rights reserved.
                        </p>
                    </Reveal>
                    <Reveal delay={0.6}>
                        <p className="font-display text-4xl font-extrabold tracking-tight text-warm-900/40 sm:text-5xl">
                            BATAGOR PELANGI
                        </p>
                    </Reveal>
                </div>
            </div>
        </footer>
    );
}
