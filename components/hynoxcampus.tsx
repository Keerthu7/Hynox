"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from "./ThemeProvider";

const HynoxCampus = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-12 px-4 md:px-8 transition-colors duration-500 ${isDark ? "bg-black" : "bg-[#F8F9FA]"}`}>
      <div className={`max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-0 p-8 md:p-14 rounded-3xl transition-colors duration-500 ${
        isDark ? "bg-[#1a1a1a] border border-white/5" : "bg-[#F3F4F6]"
      }`}>
        
        {/* Left Side: Logo Branding in White Box */}
        <div className="flex-shrink-0 bg-white p-8 rounded-sm shadow-sm flex flex-col items-center justify-center w-52 h-52">
          <div className="flex flex-col items-center">
            <span className="text-black text-[9px] font-black tracking-[0.2em] uppercase mb-[-6px]">campus</span>
            <span className="text-black text-6xl font-black tracking-tighter leading-tight">HX</span>
          </div>
          <div className="flex gap-1 mt-1">
            <div className="w-5 h-0.5 bg-[#00AEEF]"></div>
            <div className="w-5 h-0.5 bg-[#EF4136]"></div>
            <div className="w-5 h-0.5 bg-[#8CC63F]"></div>
            <div className="w-5 h-0.5 bg-[#FFD204]"></div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden md:block w-[1px] h-40 bg-gray-300 mx-10"></div>

        {/* Right Side: Content */}
        <div className="flex-grow flex flex-col justify-between py-1 mt-8 md:mt-0 h-52">
          <div className="text-left">
            <h2 className={`text-3xl md:text-[2.5rem] font-semibold mb-6 tracking-tight leading-tight ${isDark ? "text-white" : "text-black"}`}>
              Introducing Hynox Campus
            </h2>
            <div className="space-y-1">
              <p className={`text-base md:text-lg font-medium ${isDark ? "text-white/90" : "text-gray-900"}`}>
                Where talent meets real-world innovation.
              </p>
              <p className={`text-base md:text-lg font-normal ${isDark ? "text-white/60" : "text-gray-600"}`}>
                From learning to live projects — we build industry-ready professionals.
              </p>
            </div>
          </div>
          
          <div className="flex justify-end">
             <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2 bg-[#0084ff] text-white rounded-lg text-sm font-bold transition-all hover:bg-[#0074ea] shadow-sm"
                onClick={() => window.open('https://campus.hynox.in', '_blank')}
             >
                Explore Campus
             </motion.button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HynoxCampus;