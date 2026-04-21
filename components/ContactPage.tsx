"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from "./ThemeProvider";

export default function ContactPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className={`min-h-screen pt-36 pb-20 px-6 md:px-12 lg:px-24 xl:px-32 font-sans overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#f4f4f5]" : "bg-white text-gray-900"}`}>
      <div className="max-w-[1240px] mx-auto">

        {/* Main Title Section - Left Aligned */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className={`text-[44px] md:text-[54px] font-serif mb-3 leading-tight tracking-[0.02em] ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>Get In Touch</h1>
          <p className={`text-[16px] font-light leading-relaxed max-w-lg ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
            Tell us about your project and let's start building.
          </p>
        </motion.div>

        {/* Form and Schedule Card Container */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 justify-between items-start">

          {/* LEFT: Contact Form Section */}
          <motion.div
            className="w-full lg:flex-1 flex flex-col gap-5"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >

            {/* Input Row 1 */}
            <div className="flex flex-col sm:flex-row gap-5">
              <input
                type="text" placeholder="Your Name"
                className={`w-full sm:w-1/2 border rounded-[10px] px-5 py-[14px] text-[13px] outline-none transition-all ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-gray-200 placeholder-[#71717a] focus:border-[#52525b]" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                }`}
              />
              <input
                type="email" placeholder="your@email.com"
                className={`w-full sm:w-1/2 border rounded-[10px] px-5 py-[14px] text-[13px] outline-none transition-all ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-gray-200 placeholder-[#71717a] focus:border-[#52525b]" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                }`}
              />
            </div>

            {/* Input Row 2 */}
            <div className="flex flex-col sm:flex-row gap-5">
              <input
                type="text" placeholder="Phone Number"
                className={`w-full sm:w-1/2 border rounded-[10px] px-5 py-[14px] text-[13px] outline-none transition-all ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-gray-200 placeholder-[#71717a] focus:border-[#52525b]" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                }`}
              />
              <input
                type="text" placeholder="Company Name"
                className={`w-full sm:w-1/2 border rounded-[10px] px-5 py-[14px] text-[13px] outline-none transition-all ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-gray-200 placeholder-[#71717a] focus:border-[#52525b]" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                }`}
              />
            </div>

            {/* Input Row 3 (Dropdowns) */}
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="relative w-full sm:w-[45%]">
                <select className={`w-full border rounded-[10px] px-5 py-[14px] text-[13px] outline-none appearance-none cursor-pointer ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-[#71717a]" : "bg-gray-50 border-gray-200 text-gray-500"
                }`}>
                  <option>Select Service</option>
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>Custom Software</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#52525b]">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 1L5 5L9 1" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>

              <div className="relative w-full sm:w-[45%]">
                <select className={`w-full border rounded-[10px] px-5 py-[14px] text-[13px] outline-none appearance-none cursor-pointer ${
                  isDark ? "bg-[#1a1a1c] border-[#27272a] text-[#71717a]" : "bg-gray-50 border-gray-200 text-gray-500"
                }`}>
                  <option>Budget Range</option>
                  <option>$5k - $10k</option>
                  <option>$10k - $25k</option>
                  <option>$25k+</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#52525b]">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 1L5 5L9 1" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>

            <textarea
              placeholder="Tell us more about your project..."
              className={`w-full border rounded-[12px] px-5 py-4 text-[13px] outline-none transition-all resize-none min-h-[150px] ${
                isDark ? "bg-[#1a1a1c] border-[#27272a] text-gray-200 placeholder-[#71717a] focus:border-[#52525b]" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
              }`}
            ></textarea>

            <button className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white text-[14px] font-medium py-[14px] rounded-[8px] transition-all duration-300 shadow-[0_4px_14px_rgba(59,130,246,0.25)] flex items-center justify-center">
              Send Message
            </button>
          </motion.div>

          {/* RIGHT: Schedule Call Card Section */}
          <motion.div
            className={`w-full lg:flex-1 rounded-[20px] p-6 lg:p-8 flex flex-col xl:flex-row gap-6 lg:gap-8 shadow-2xl relative lg:mt-[-150px] lg:ml-auto border ${
              isDark ? "bg-[#161618] border-[#27272a]/40" : "bg-white border-gray-100"
            }`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >

            {/* Left Column: Info Section */}
            <div className="flex-1 flex flex-col pt-2 min-w-[200px]">
              <h2 className={`text-[32px] font-serif mb-3 leading-tight tracking-[0.01em] ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>
                Schedule a Call
              </h2>
              <p className={`text-[14px] mb-8 leading-relaxed max-w-[280px] ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
                Spend 30 minutes with our team to discuss your project and goals.
              </p>

              <ul className="space-y-6 flex-1 pr-2 mb-8">
                <li className="flex items-start gap-4">
                  <div className="w-[18px] h-[18px] rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-2.5 h-2.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <p className={`text-[14px] font-semibold mb-1 ${isDark ? "text-[#e4e4e7]" : "text-gray-900"}`}>30-minute Strategy Call</p>
                    <p className={`text-[12px] leading-tight ${isDark ? "text-[#71717a]" : "text-gray-500"}`}>Deep dive into your requirements</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-[18px] h-[18px] rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-2.5 h-2.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <p className={`text-[14px] font-semibold mb-1 ${isDark ? "text-[#e4e4e7]" : "text-gray-900"}`}>Expert Consultation</p>
                    <p className={`text-[12px] leading-tight ${isDark ? "text-[#71717a]" : "text-gray-500"}`}>Insights from our senior team</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-[18px] h-[18px] rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-2.5 h-2.5 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <p className={`text-[14px] font-semibold mb-1 ${isDark ? "text-[#e4e4e7]" : "text-gray-900"}`}>Project Plan</p>
                    <p className={`text-[12px] leading-tight ${isDark ? "text-[#71717a]" : "text-gray-500"}`}>Personalized roadmap for success</p>
                  </div>
                </li>
              </ul>

              <button className="bg-[#3b82f6] text-white px-6 py-2.5 rounded-[8px] text-[13px] font-semibold hover:bg-blue-600 transition-all self-start w-fit shadow-[0_4px_14px_rgba(59,130,246,0.3)]">
                Schedule Now
              </button>
            </div>

            {/* Right Column: Calendar Widget Section (Scaled to fit) */}
            <div className={`w-[280px] shrink rounded-[14px] p-5 shadow-md flex flex-col h-fit border ${
              isDark ? "bg-[#1c1c1f] border-[#27272a]/30" : "bg-gray-50 border-gray-100"
            }`}>
              <div className="flex justify-between items-center mb-5 px-1">
                <span className={`text-[13px] font-serif ${isDark ? "text-[#e4e4e7]" : "text-gray-900"}`}>March 2024</span>
                <div className="flex gap-3 text-[#52525b]">
                  <button className={`transition-colors ${isDark ? "hover:text-white" : "hover:text-gray-900"}`}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
                  </button>
                  <button className={`transition-colors ${isDark ? "hover:text-white" : "hover:text-gray-900"}`}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 text-[8px] text-[#71717a] text-center mb-3 uppercase tracking-[0.05em] font-medium border-b border-[#27272a]/30 pb-2">
                <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
              </div>

              <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center text-[11px] font-medium mb-5">
                {/* Empty grid items for March 2024 */}
                <div></div><div></div><div></div><div></div><div></div>
                <div className="py-1.5 text-[#3f3f46]">1</div>
                <div className="py-1.5 text-[#3f3f46]">2</div>

                {[...Array(30)].map((_, i) => {
                  const date = i + 3;
                  const isSelected = date === 15;
                  // Specific highlighted grid items from visual reference
                  const isHighlighted = [3, 6, 9, 12, 18, 21, 24, 27, 30].includes(date);

                  return (
                    <div key={date} className="flex items-center justify-center">
                      <button className={`w-8 h-8 flex items-center justify-center rounded-[6px] transition-all ${isSelected ? 'bg-[#3b82f6] text-white font-bold shadow-[0_2px_8px_rgba(59,130,246,0.35)]' :
                        isHighlighted ? 'bg-[#27272a]/80 text-[#e4e4e7] hover:bg-[#3f3f46]' : 'text-[#71717a] hover:text-[#e4e4e7] hover:bg-white/5'
                        }`}>
                        {date}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[#27272a]/30 mt-1">
                <p className="text-[10px] text-[#71717a] mb-3 ml-1 text-left font-medium">Available Times</p>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <button className="bg-transparent border border-[#27272a] py-2 rounded-[6px] text-[#a1a1aa] hover:border-[#52525b] hover:text-[#e4e4e7] transition-colors font-medium">10:00 AM</button>
                  <button className="bg-transparent border border-[#27272a] py-2 rounded-[6px] text-[#a1a1aa] hover:border-[#52525b] hover:text-[#e4e4e7] transition-colors font-medium">2:00 PM</button>
                  <button className="bg-transparent border border-[#27272a] py-2 rounded-[6px] text-[#a1a1aa] hover:border-[#52525b] hover:text-[#e4e4e7] transition-colors font-medium">3:30 PM</button>
                  <button className="bg-transparent border border-[#27272a] py-2 rounded-[6px] text-[#a1a1aa] hover:border-[#52525b] hover:text-[#e4e4e7] transition-colors font-medium">4:00 PM</button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
