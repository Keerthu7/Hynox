"use client";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function GrowCTA() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <section className="w-full relative z-20 flex justify-center py-16 px-4">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }} // ✅ Scroll forward & back
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-[1000px] min-h-[340px] md:min-h-[400px] rounded-[24px] overflow-hidden flex flex-col md:flex-row shadow-2xl relative transition-colors duration-500 ${
          isDark ? "bg-[#1C1C1E] border border-white/5" : "bg-[#F1F3F5]"
        }`}
      >

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 px-6 md:px-14 py-10 md:py-0 flex flex-col justify-center z-10"
        >
          <h2 className={`text-[26px] md:text-[34px] font-serif leading-[1.25] mb-5 max-w-[420px] transition-colors duration-500 ${
            isDark ? "text-[#e5e5e5]" : "text-[#111827]"
          }`}>
            Ready to grow your business
            <br className="hidden md:block" />
            with a powerful website?
          </h2>

          <p className={`font-sans text-[14px] md:text-[15px] leading-[1.7] max-w-[400px] transition-colors duration-500 ${
            isDark ? "text-zinc-400" : "text-[#4B5563]"
          }`}>
            Short, sharp, and to the point, our web solutions
            drive real results, enhance user satisfaction,
            and directly increase revenue.
          </p>
        </motion.div>

        {/* Right Gradient Background */}
        <div
          className="absolute right-0 top-0 bottom-0 w-[55%] bg-gradient-to-br from-[#FFE699] via-[#F2B044] to-[#E5882E] hidden md:block"
          style={{ clipPath: "polygon(25% 0, 100% 0, 100% 100%, 0 100%)" }}
        />

        {/* Mobile Gradient */}
        <div className="absolute right-0 bottom-0 top-[60%] left-0 bg-gradient-to-br from-[#FFE699] via-[#F2B044] to-[#E5882E] md:hidden"></div>

        {/* Right Content */}
        <div className="flex-1 flex flex-col items-center justify-center relative z-20 pr-0 md:pr-12 mt-10 md:mt-0 pb-10 md:pb-0">

          {/* Sales Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`rounded-[16px] shadow-xl px-10 py-6 mb-8 text-center transition-colors duration-500 ${
              isDark ? "bg-[#2A2A2C]" : "bg-white"
            }`}
          >
            <h3 className={`text-[36px] md:text-[42px] font-serif font-bold leading-none mb-2 ${
              isDark ? "text-[#e5e5e5]" : "text-[#111827]"
            }`}>
              100%
            </h3>

            <p className={`font-sans font-bold text-[12px] tracking-widest uppercase leading-tight ${
              isDark ? "text-zinc-400" : "text-[#4B5563]"
            }`}>
              SALES
              <br />
              INCREASES
            </p>
          </motion.div>

          {/* Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#4477D4] hover:bg-[#3460B2] text-white px-10 py-3.5 rounded-full font-sans text-[15px] tracking-wide transition-colors shadow-lg shadow-blue-900/40"
          >
            Talk to Our Team
          </motion.button>

        </div>

      </motion.div>

    </section>
  );
}