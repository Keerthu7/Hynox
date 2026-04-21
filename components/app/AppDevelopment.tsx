"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "../ThemeProvider";

export default function AppDevelopment() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    return (
        <section className={`w-full py-12 sm:py-16 px-6 sm:px-10 overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-[#020d0d]"}`}>
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center md:gap-0">

                {/* Left Side: Mockups with Decorative Elements */}
                <div className="w-full md:w-1/2 relative flex justify-center items-start pt-12 md:mr-12">

                    {/* Blue Backdrop Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="w-[360px] sm:w-[700px] md:w-[950px] aspect-[1.1/1] bg-[#5D83DA] rounded-3xl relative shadow-2xl p-16 sm:p-20"
                    >
                        {/* Dark iPhone Mockup (Main) */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            viewport={{ once: false, amount: 0.3 }}
                            className="absolute top-1/2 left-8 sm:left-12 -translate-y-1/2 w-[160px] sm:w-[190px] md:w-[210px] aspect-[1/2] rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-black/95 z-10"
                        >
                            <Image
                                src="/images/app-preview.png"
                                alt="Premium App Dashboard"
                                fill
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Light iPhone Mockup (Secondary) */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                            viewport={{ once: false, amount: 0.3 }}
                            className="absolute bottom-10 sm:bottom-12 right-8 sm:right-12 w-[130px] sm:w-[160px] md:w-[180px] aspect-[1/2] rounded-[2rem] overflow-hidden shadow-xl border-[6px] border-[#f8f8f8] z-10"
                        >
                            <Image
                                src="/images/app-preview.png"
                                alt="Premium App Dashboard Small"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Side: Content */}
                <div className="w-full md:w-1/2 text-left md:pl-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="space-y-6 max-w-sm"
                    >
                        <p className={`text-base sm:text-lg leading-relaxed font-light ${isDark ? "text-zinc-400" : "text-white/60"}`}>
                            Engineering high-performance mobile applications with a focus on seamless user experience. From native iOS and Android to cross-platform solutions, we deliver apps that drive engagement and business growth through scalable architecture and premium design.
                        </p>

                        <div className="pt-10">
                            <button className={`font-black text-xs tracking-[0.4em] uppercase relative group ${isDark ? "text-[#e5e5e5]" : "text-white"}`}>
                                Explore More
                                <span className={`absolute -bottom-2 left-0 w-full h-[1.5px] transition-transform duration-300 scale-x-50 group-hover:scale-x-100 origin-left ${isDark ? "bg-[#D4AF37]" : "bg-[#40D3B0]"}`}></span>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}