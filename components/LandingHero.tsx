"use client";

import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export default function LandingHero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`relative min-h-[65vh] flex flex-col items-center justify-center pt-40 pb-20 px-4 transition-colors duration-500 ${isDark ? "bg-[#0a0a0a]" : "bg-white"}`}>
      <div className="max-w-4xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 ${isDark ? "text-white" : "text-[#0f172a]"}`}>
            Your Strategic Software Team
          </h1>
          <h2 className={`text-3xl md:text-5xl font-bold mb-12 ${isDark ? "text-white" : "text-[#0f172a]"}`}>
            Ready When you are
          </h2>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-[#0084ff] text-white rounded-full text-base font-medium shadow-lg shadow-blue-500/30 transition-all"
          >
            About us
          </motion.button>
        </motion.div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
