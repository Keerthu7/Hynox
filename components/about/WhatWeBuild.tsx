"use client";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function WhatWeBuild() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="w-full flex justify-center pb-24 overflow-hidden">
      <div className="w-full flex flex-col items-center">
        {/* Top Header */}
        <div className="w-full max-w-6xl mx-auto px-6 pt-16 pb-4 text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-200px" }}
            variants={fadeUpVariant}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`text-4xl md:text-5xl lg:text-[4rem] font-serif tracking-tight mb-4 ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}
          >
            What We Build Today
          </motion.h2>
        </div>

        {/* Divider and Grid */}
        <div className="w-full pt-4 pb-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-200px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6"
          >

            {/* Card 1 */}
            <motion.div variants={fadeUpVariant} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className={`p-8 lg:p-10 flex flex-col items-start rounded-[24px] border transition-all duration-300 relative group overflow-hidden ${isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-black/5 shadow-sm"}`}>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br from-[#D4AF37]/40 to-transparent blur-2xl"></div>
              <div className="flex justify-between items-start w-full mb-10 relative z-10">
                <span className="text-4xl md:text-5xl font-sans font-bold text-[#D4AF37] tracking-tighter">01</span>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" className="opacity-80">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <h3 className={`text-[1.35rem] font-sans font-semibold mb-4 tracking-tight leading-tight relative z-10 ${isDark ? "text-white" : "text-[#0f172a]"}`}>Digital<br />Products</h3>
              <p className="text-[10px] md:text-[11px] uppercase font-sans font-bold text-[#D4AF37] tracking-[0.1em] mb-4 relative z-10 w-full">ENGINEERED FOR SCALE.</p>
              <ul className={`flex flex-col gap-3 text-[14px] leading-[1.6] font-sans relative z-10 w-full ${isDark ? "text-white/70" : "text-gray-600"}`}>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>We design and develop scalable digital platforms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>Built to dominate markets with strong architecture and modern technology.</span>
                </li>
              </ul>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeUpVariant} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className={`p-8 lg:p-10 flex flex-col items-start rounded-[24px] border transition-all duration-300 relative group overflow-hidden ${isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-black/5 shadow-sm"}`}>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br from-[#D4AF37]/40 to-transparent blur-2xl"></div>
              <div className="flex justify-between items-start w-full mb-10 relative z-10">
                <span className="text-4xl md:text-5xl font-sans font-bold text-[#D4AF37] tracking-tighter">02</span>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" className="opacity-80">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                </svg>
              </div>
              <h3 className={`text-[1.35rem] font-sans font-semibold mb-4 tracking-tight leading-tight relative z-10 ${isDark ? "text-white" : "text-[#0f172a]"}`}>Enterprise<br />Systems</h3>
              <p className="text-[10px] md:text-[11px] uppercase font-sans font-bold text-[#D4AF37] tracking-[0.1em] mb-4 relative z-10 w-full">BUILT FOR CONTROL.</p>
              <ul className={`flex flex-col gap-3 text-[14px] leading-[1.6] font-sans relative z-10 w-full ${isDark ? "text-white/70" : "text-gray-600"}`}>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>High-performance software engineered to optimize operations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>Improve efficiency, and give you sustained competitive advantage.</span>
                </li>
              </ul>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeUpVariant} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className={`p-8 lg:p-10 flex flex-col items-start rounded-[24px] border transition-all duration-300 relative group overflow-hidden ${isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-black/5 shadow-sm"}`}>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br from-[#D4AF37]/40 to-transparent blur-2xl"></div>
              <div className="flex justify-between items-start w-full mb-10 relative z-10">
                <span className="text-4xl md:text-5xl font-sans font-bold text-[#D4AF37] tracking-tighter">03</span>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" className="opacity-80">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <h3 className={`text-[1.35rem] font-sans font-semibold mb-4 tracking-tight leading-tight relative z-10 ${isDark ? "text-white" : "text-[#0f172a]"}`}>Technical<br />Partnerships</h3>
              <p className="text-[10px] md:text-[11px] uppercase font-sans font-bold text-[#D4AF37] tracking-[0.1em] mb-4 relative z-10 w-full">DESIGNED FOR CONTINUITY.</p>
              <ul className={`flex flex-col gap-3 text-[14px] leading-[1.6] font-sans relative z-10 w-full ${isDark ? "text-white/70" : "text-gray-600"}`}>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>We go beyond delivery—offering continuous improvements.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-1 text-[10px]">•</span>
                  <span>System upgrades and long-term technical support for sustained growth.</span>
                </li>
              </ul>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
