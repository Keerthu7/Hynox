"use client";

import React from 'react';
import { useTheme } from "./ThemeProvider";

const CtaSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-24 px-4 sm:px-8 flex justify-center items-center font-sans transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-white"}`}>
      
      <div className={`relative rounded-[2.5rem] py-16 md:py-24 px-6 md:px-12 max-w-5xl w-full flex flex-col items-center text-center shadow-2xl overflow-hidden transition-colors duration-500 border ${
        isDark ? "bg-[#1C1C1E] text-[#e5e5e5] border-white/5" : "bg-[#1a2542] text-white border-none"
      }`}>
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[300px] h-[300px] bg-blue-100/5 blur-[100px] rounded-full"></div>
        </div>

        <div className="relative z-10">
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
            Have a project in mind?<br />
            Let's build it together.
          </h2>
          
          <p className="text-gray-400 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you need a scalable web platform or a stunning digital experience, our<br className="hidden md:block" />
            team at <span className="font-semibold text-white tracking-wider">HYNOX</span> is ready to bring your vision to life.
          </p>
          
          <button className="group bg-white text-black font-medium py-3.5 px-8 rounded-full inline-flex items-center gap-3 transition-all duration-300 hover:bg-blue-500 hover:text-white">
            Talk to our team
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>

        </div>
      </div>
      
    </section>
  );
};

export default CtaSection;