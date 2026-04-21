"use client";

import React from 'react';
import { useTheme } from "./ThemeProvider";

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className={`pt-20 pb-8 px-6 md:px-12 lg:px-24 font-sans transition-colors duration-500 ${isDark ? "bg-black" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          
          <div className="md:w-1/3 pr-4">
            <h3 className={`font-serif font-bold text-xl mb-6 tracking-wider ${isDark ? "text-white" : "text-black"}`}>
              HYNOX
            </h3>
            <p className={`${isDark ? "text-white/40" : "text-[#888888]"} text-sm leading-relaxed max-w-xs`}>
              High-ticket IT systems and dedicated support for enterprises scaling globally. 
              Built for reliability, security, and the future.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-12 md:gap-24">
            
            <div>
              <h4 className={`font-serif font-bold text-xs tracking-widest uppercase mb-6 ${isDark ? "text-white" : "text-black"}`}>
                SERVICES
              </h4>
              <ul className={`space-y-4 text-sm ${isDark ? "text-white/40" : "text-[#888888]"}`}>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Web Development</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>App Development</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Shopify Development</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Custom Software</a></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-serif font-bold text-xs tracking-widest uppercase mb-6 ${isDark ? "text-white" : "text-black"}`}>
                COMPANY
              </h4>
              <ul className={`space-y-4 text-sm ${isDark ? "text-white/40" : "text-[#888888]"}`}>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>About Us</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Our Work</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Contact</a></li>
                <li><a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>Opportunities</a></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-serif font-bold text-xs tracking-widest uppercase mb-6 ${isDark ? "text-white" : "text-black"}`}>
                GET IN TOUCH
              </h4>
              <ul className={`space-y-4 text-sm ${isDark ? "text-white/40" : "text-[#888888]"}`}>
                <li><a href="mailto:thehynoxofficial@gmail.com" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>thehynoxofficial@gmail.com</a></li>
                <li><a href="tel:+918870524355" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>+91 8870524355</a></li>
                <li className="pt-2">Tirupur, Tamil Nadu</li>
              </ul>
            </div>

          </div>
        </div>

        <div className={`flex flex-col md:flex-row justify-between items-center text-xs pt-6 mt-16 border-t ${isDark ? "text-white/20 border-white/5" : "text-[#a0a0a0] border-gray-100"}`}>
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-serif text-[10px] tracking-widest ${isDark ? "bg-white text-black" : "bg-[#1a1a1a] text-white"}`}>
              N
            </div>
            <p className="tracking-wide uppercase">
              © 2026 HYNOX. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className={`flex gap-8 tracking-widest uppercase ${isDark ? "text-white/20" : "text-[#a0a0a0]"}`}>
            <a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>PRIVACY</a>
            <a href="#" className={`transition-colors duration-300 ${isDark ? "hover:text-white" : "hover:text-black"}`}>TERMS</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;