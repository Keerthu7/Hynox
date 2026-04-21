"use client";

import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const brands = [
    {
        name: "TEEREX",
        render: (isDark: boolean) => (
            <span className={`text-xl font-bold tracking-[0.2em] ${isDark ? "text-white" : "text-black"}`}>TEEREX</span>
        ),
    },
    {
        name: "SS",
        render: (isDark: boolean) => (
            <div className={`w-16 h-16 border-2 flex items-center justify-center ${isDark ? "border-white" : "border-black"}`}>
                <svg viewBox="0 0 40 40" className="w-12 h-12">
                    <path d="M12 14 C 12 10, 28 10, 28 14 C 28 18, 12 22, 12 26 C 12 30, 28 30, 28 26" stroke={isDark ? "white" : "black"} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <path d="M12 20 C 12 16, 28 16, 28 20 C 28 24, 12 28, 12 32" stroke={isDark ? "white" : "black"} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5"/>
                </svg>
            </div>
        ),
    },
    {
        name: "Team 3",
        render: (isDark: boolean) => (
            <div className="flex items-center gap-2">
                <span className="text-4xl font-bold text-[#1e40af] tracking-tighter">TB</span>
                <div className="flex flex-col text-left leading-tight">
                    <div className="flex items-center gap-1">
                        <span className="text-xl font-bold text-[#1e40af]">Team</span>
                        <span className="text-3xl font-bold text-[#1e40af]">3</span>
                    </div>
                    <span className="text-[10px] text-[#1e40af] font-semibold uppercase tracking-wider">Associates</span>
                </div>
            </div>
        ),
    },
    {
        name: "JP Aluminium",
        render: (isDark: boolean) => (
            <div className="flex flex-col items-center">
                <svg viewBox="0 0 60 60" className="w-14 h-14">
                    <path d="M15 45 L30 15 L45 45" stroke="#ef4444" strokeWidth="3" fill="none" />
                    <path d="M22 45 L30 30 L38 45" stroke="#ef4444" strokeWidth="2" fill="none" />
                    <path d="M30 15 L30 45" stroke="#ef4444" strokeWidth="2" fill="none" />
                </svg>
                <div className="flex flex-col text-center -mt-2">
                    <span className="text-[9px] font-black text-[#ef4444] leading-none">JP ALUMINIUM</span>
                    <span className="text-[6px] text-[#ef4444] font-bold leading-none uppercase">Interior Works</span>
                </div>
            </div>
        ),
    },
    {
        name: "B Logo",
        render: (isDark: boolean) => (
            <div className={`w-16 h-16 flex items-center justify-center rounded bg-slate-100 ${isDark ? "bg-[#1a1a1a]" : "bg-[#E5E7EB]"}`}>
                <div className="relative w-12 h-12 flex items-center justify-center">
                    <span className={`text-4xl font-serif italic font-bold z-10 ${isDark ? "text-white" : "text-black"}`}>B</span>
                    <div className={`absolute inset-0 border-[1.5px] ${isDark ? "border-white/30" : "border-black/30"} rounded-full rotate-45`}></div>
                    <div className={`absolute bottom-1 right-1 text-[12px] font-black ${isDark ? "text-white" : "text-black"}`}>+</div>
                </div>
            </div>
        ),
    },
];

export default function TrustedBy() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    // Create 4 rows of the same logos for demonstration like the image
    const allLogos = [...brands, ...brands, ...brands, ...brands];

    return (
        <section className={`w-full pt-0 pb-24 px-4 md:px-8 transition-colors duration-500 ${isDark ? "bg-black" : "bg-white"}`}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="max-w-6xl mx-auto"
            >
                {/* Title */}
                <h2
                    className={`text-center text-xl md:text-2xl font-black mb-12 tracking-wider uppercase ${isDark ? "text-white" : "text-black"}`}
                >
                    GLOBAL CLIENTS
                </h2>

                {/* Logo Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-12 gap-x-6">
                    {allLogos.map((brand, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: (i % 5) * 0.1 }}
                            className="flex items-center justify-center p-2"
                        >
                            <div className="scale-90 transform origin-center">
                                {brand.render(isDark)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
