"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";

export default function SolutionsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const cardBaseStyle = `p-6 md:p-7 rounded-[1.5rem] flex flex-col justify-between transition-all duration-500 shadow-sm min-h-[400px] ${
    isDark 
      ? "bg-[#0f0f0f] border border-white/10" 
      : "bg-white border border-slate-200"
  }`;

  return (
    <section className={`py-24 transition-colors duration-500 ${isDark ? "bg-[#0a0a0a]" : "bg-white"}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12 mb-32">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-7xl font-extrabold pb-2 ${isDark ? "text-white" : "text-black"}`} style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em" }}>
            our <span className="text-[#4285F4]">solutions</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1: Ecommerce */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cardBaseStyle}
          >
            <div className="space-y-4">
              <h3 className={`text-xl lg:text-2xl font-bold leading-tight ${isDark ? "text-white" : "text-[#0f172a]"}`}>
                END-TO-END ECOMMERCE<br />SUPPORT
              </h3>
              
              <div className="space-y-2">
                <p className={`text-base lg:text-lg font-medium ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}>
                  Website Development (Shopify / Custom)
                </p>
                <ul className={`space-y-1 text-sm lg:text-base pl-1 ${isDark ? "text-white/60" : "text-[#1a1a1a] font-medium"}`}>
                  <li className="flex gap-3"><span>•</span> Store Setup & Optimization</li>
                  <li className="flex gap-3"><span>•</span> Performance Marketing (Meta & Google Ads)</li>
                  <li className="flex gap-3"><span>•</span> Sales Funnel & Conversion Optimization</li>
                  <li className="flex gap-3"><span>•</span> Social Media Marketing & Management</li>
                  <li className="flex gap-3"><span>•</span> Product Shoots & UGC Video Creation</li>
                  <li className="flex gap-3"><span>•</span> Analytics, Tracking & Growth Monitoring</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <p className={`text-base lg:text-lg font-medium ${isDark ? "text-white" : "text-[#1a1a1a]"}`}>
                From idea to revenue — we handle everything.
              </p>
              <div className="flex justify-end">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-3 bg-[#0084ff] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-colors"
                >
                  Know More
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Enterprise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cardBaseStyle}
          >
            <div className="space-y-4">
              <h3 className={`text-xl lg:text-2xl font-bold leading-tight ${isDark ? "text-white" : "text-[#0f172a]"}`}>
                ENTERPRISE SYSTEMS &<br />AUTOMATION
              </h3>
              
              <div className="space-y-2">
                <p className={`text-base lg:text-lg font-medium ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}>
                  Transform your operations with intelligent, scalable business systems.
                </p>
                <ul className={`space-y-1 text-sm lg:text-base pl-1 ${isDark ? "text-white/60" : "text-[#1a1a1a] font-medium"}`}>
                  <li className="flex gap-3"><span>•</span> Custom ERP & Business Platforms</li>
                  <li className="flex gap-3"><span>•</span> Workflow Automation & Process Control</li>
                  <li className="flex gap-3"><span>•</span> Inventory, Orders & Financial Systems</li>
                  <li className="flex gap-3"><span>•</span> Real-time Analytics & Monitoring</li>
                  <li className="flex gap-3"><span>•</span> System Integration & API Infrastructure</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <p className={`text-base lg:text-lg font-medium ${isDark ? "text-white" : "text-[#1a1a1a]"}`}>
                A complete system to run, track, and scale your business.
              </p>
              <div className="flex justify-end">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-3 bg-[#0084ff] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-colors"
                >
                  Know More
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Services Heading */}
      <div className="text-center mb-16">
        <h2 className={`text-4xl md:text-7xl font-extrabold pb-2 ${isDark ? "text-white" : "text-black"}`} style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em" }}>
          our <span className="text-[#4285F4]">services</span>
        </h2>
      </div>

      {/* Service Grid: 2 rows of 4 cards each - SEPARATE CARDS WITH GAPS */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 px-4 md:px-8 lg:px-12`}>
        {[
          { lines: ["WEB", "DEVELOPMENT"], img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80", href: "/web" },
          { lines: ["APP", "DEVELOPMENT"], img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", href: "/app" },
          { lines: ["CUSTOM", "DEVELOPMENT"], img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80", href: "/web" },
          { lines: ["AI/ML &", "N8N SOLUTIONS"], img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", href: "/web" },
          { lines: ["PERFORMANCE", "MARKETING"], img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", href: "/web" },
          { lines: ["SOCIAL MEDIA", "MARKETING"], img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80", href: "/web" },
          { lines: ["SHOPIFY", "DEVELOPMENT"], img: "https://images.unsplash.com/photo-1612550791302-31123281216d?w=800&q=80", href: "/shopify" },
          { lines: ["UGC VIDEO", "CREATION"], img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800&q=80", href: "/web" }
        ].map((service, idx) => (
          <Link 
            key={idx}
            href={service.href}
            className="group block"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className={`relative min-h-[280px] md:min-h-[320px] lg:min-h-[350px] flex flex-col items-center justify-center text-center p-8 md:p-10 rounded-none border transition-all duration-500 overflow-hidden h-full shadow-lg hover:shadow-2xl ${
                isDark 
                  ? "bg-[#09090B] text-white border-white/10 hover:border-blue-500/30" 
                  : "bg-white text-black border-black/5 hover:border-blue-600/30"
              }`}
            >
              {/* Bright Background Image - Micro Blur for Text Readability */}
              <div 
                className={`absolute inset-0 z-0 transition-opacity duration-700 bg-cover bg-center blur-[1px] ${
                  isDark ? "opacity-70 group-hover:opacity-100" : "opacity-60 group-hover:opacity-100"
                }`}
                style={{ backgroundImage: `url(${service.img})` }}
              />

              {/* Very Subtle Gradient Overlay for Text Readability */}
              <div className={`absolute inset-0 z-1 bg-gradient-to-b ${isDark ? "from-black/60 via-transparent to-black/60" : "from-white/40 via-transparent to-white/40"}`} />

              {/* Subtle Glow Effect on Hover (Dark Mode) */}
              {isDark && (
                <div className="absolute inset-0 z-2 bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors duration-500 pointer-events-none"></div>
              )}
              
              <h3 
                className={`relative z-10 text-[14px] md:text-base lg:text-lg font-bold tracking-widest uppercase transition-all duration-300 group-hover:scale-105 flex flex-col gap-1 ${
                  isDark ? "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" : "text-[#1a2542] drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
                }`} 
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {service.lines.map((line, lIdx) => (
                  <span key={lIdx}>{line}</span>
                ))}
              </h3>

              {/* "Know More" Link in bottom right - Always Visible */}
              <div className="absolute bottom-6 right-8 z-10 flex items-center gap-2 transition-all duration-300">
                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${isDark ? "text-white" : "text-black"}`}>
                  Know More
                </span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${isDark ? "text-blue-400" : "text-blue-600"} group-hover:translate-x-1 transition-transform duration-300`}>
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
