"use client";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function AboutStatement() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="w-full px-4 md:px-6 lg:px-8 pt-0 pb-8 overflow-hidden relative transition-colors duration-500">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `linear-gradient(to bottom, transparent, ${isDark ? '#09090b' : '#ffffff'}, transparent)`, opacity: 0.5 }}></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-200px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center origin-center rounded-2xl relative z-10"
      >
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.3 }
            }
          }}
          className={`text-[2rem] md:text-[3rem] lg:text-[4.5rem] font-serif text-[#D4AF37] leading-[1.1] tracking-tight uppercase py-16 px-8 md:px-20 rounded-3xl w-full max-w-5xl mx-auto border shadow-2xl ${
            isDark ? "bg-black border-white/5" : "bg-white border-black/5"
          }`}
        >
          <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="block">WE DIDN&apos;T WANT TO</motion.span>
          <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="block">BE DEVELOPERS.</motion.span>
          <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="block">WE WANTED TO</motion.span>
          <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }} className="block">BUILD SYSTEMS.</motion.span>
        </motion.h2>
      </motion.div>
    </section>
  );
}
