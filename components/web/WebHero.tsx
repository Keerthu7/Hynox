"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function WebHero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`relative w-full min-h-[85vh] md:min-h-screen flex items-center pt-[90px] md:pt-[100px] pb-12 overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-[#fafbfe]"}`}>

      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center h-full">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0, rotate: [0, 1, -1, 1, 0] }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col justify-center order-2 lg:order-1"
        >
          <h1 className={`text-[32px] sm:text-[38px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.2] tracking-tight mb-5 ${isDark ? "text-[#e5e5e5]" : "text-[#1a2542]"}`}>
            Leading Web Development Company <br />
            Building Scalable Digital Experiences
          </h1>

          <p className={`text-[14px] leading-[1.7] max-w-[480px] mb-6 ${isDark ? "text-zinc-400" : "text-[#475569]"}`}>
            HYNOX is your go-to web development partner.
          </p>

          <button className="px-7 py-3 bg-[#f59e0b] text-white rounded-full font-medium text-[14px] hover:bg-[#d97706] transition-all shadow-[0_8px_18px_rgba(245,158,11,0.35)]">
            Schedule a Call
          </button>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: 0 }}
          whileInView={{
            opacity: 1,
            y: [0, -12, 0],
            rotate: [0, 1, -1, 1, 0]
          }}
          transition={{
            duration: 1.2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop"
          }}
          viewport={{ once: false, amount: 0.4 }}
          className="relative w-full aspect-[4/3] lg:h-[520px] flex items-center justify-center order-1 lg:order-2"
        >
          <Image
            src="/hero-saas.png"
            alt="Floating SaaS Dashboards"
            fill
            className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
          />
        </motion.div>

      </div>
    </div>
  );
}