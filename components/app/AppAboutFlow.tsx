"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function AppAboutFlow() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className={`w-full transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-[#020d0d]"}`}>

      {/* ABOUT FLOW SECTION */}
      <section className="w-full py-12 sm:py-16 px-6 sm:px-10 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center md:gap-0">

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-1/2 flex flex-col justify-start pt-8 md:pr-4"
          >
            <h2 className={`text-5xl sm:text-6xl lg:text-7xl font-serif uppercase tracking-tight leading-[0.9] mb-8 ${isDark ? "text-[#e5e5e5]" : "text-white"}`}>
              ABOUT FLOW
            </h2>
            <p className={`text-base sm:text-lg max-w-sm leading-relaxed font-light ${isDark ? "text-zinc-400" : "text-white/60"}`}>
              We orchestrate the entire mobile lifecycle—from initial architectural concept to high-fidelity design and global deployment. Our flow ensures performance, security, and effortless scalability for the next generation of digital products.
            </p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.2, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-1/2 flex justify-center md:justify-start md:ml-12 mt-12 md:mt-0"
          >
            <div className="relative w-[300px] sm:w-[350px] md:w-[400px] aspect-[1/1.1] bg-[#FCD34D] p-8 sm:p-10 flex items-center justify-center overflow-visible rounded-3xl shadow-2xl">
              <div className="relative w-[180px] sm:w-[200px] md:w-[220px] aspect-[1/2] rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-black/10 z-10 bg-white">
                <Image
                  src="/images/app-preview.png"
                  alt="Flow App Preview"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Content */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-60 mt-12">
          <p className={`text-lg leading-relaxed max-w-xl ${isDark ? "text-zinc-400" : "text-gray-300"}`}>
            From startups to established brands, local or global — we build
            tailored web solutions that support your growth at every stage.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
              <Check className={`w-6 h-6 ${isDark ? "text-[#09090B]" : "text-white"}`}/>
            </div>
            <span className={`text-lg font-medium ${isDark ? "text-[#e5e5e5]" : "text-white"}`}>Perfect Partner</span>
          </div>
        </div>
      </section>

      
    </div>
  );
}