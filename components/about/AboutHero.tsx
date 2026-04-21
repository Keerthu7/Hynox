"use client";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";
import Image from "next/image";

export default function AboutHero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className={`w-full max-w-7xl mx-auto px-6 pt-24 mt-4 pb-0 flex flex-col gap-10 overflow-hidden transition-colors duration-500 ${isDark ? "text-white" : "text-black"}`}>
      {/* Top Part */}
      <div className="flex flex-col items-center text-center gap-10">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={`text-[2.75rem] md:text-5xl lg:text-[4rem] font-serif leading-[1.15] tracking-tight ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}
        >
          We Are Experts in Software Development
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-5xl rounded-2xl overflow-hidden border relative ${isDark ? "border-white/10" : "border-black/5 shadow-sm"}`}
          style={{ aspectRatio: "16/7" }}
        >
          {/* Main illustration placeholder */}
          <div className={`absolute inset-0 flex items-center justify-center ${isDark ? "bg-[#161616]" : "bg-[#f5f5f5]"}`}>
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop"
              alt="Software Development Team"
              fill
              className="object-cover opacity-80"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Part: Timeline */}
      {/* Bottom Part: Timeline */}
      <div className="w-full overflow-x-auto pb-0 mt-4 no-scrollbar">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 }
            }
          }}
          className="relative min-w-[1100px] max-w-6xl w-full h-[600px] mx-auto"
        >
          {/* 2023 */}
          <motion.div variants={fadeUpVariant} className="absolute left-[2%] top-[195px]">
            <h2 className="text-[7xl] md:text-[85px] font-serif text-[#D4AF37] leading-none tracking-tight">2023</h2>
          </motion.div>

          {/* Main Line */}
          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1 } } }} className="absolute left-[16%] right-[3%] top-[240px] h-[1px] bg-[#D4AF37]/50 pointer-events-none">
            {/* Arrow */}
            <div className="absolute right-[-10px] top-[-14px] text-[#D4AF37]/50 text-[20px] font-light">&gt;</div>
          </motion.div>

          {/* Dot 1: We are passionate (UP) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[20%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(20%+2.5px)] top-[140px] w-[1px] h-[100px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(20%+14px)] top-[140px] w-[140px]`}>
              <p className={`text-[13px] leading-[1.6] ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                We are passionate<br />Experts in Software<br />Development
              </p>
            </div>
          </motion.div>

          {/* Dot 2: Specific product (DOWN) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[28%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(28%+2.5px)] top-[240px] w-[1px] h-[120px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(28%+14px)] top-[280px] w-[130px]`}>
              <p className={`text-[13px] leading-[1.6] ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                Specific product<br />portfolios<br />initiated in 2023
              </p>
            </div>
          </motion.div>

          {/* Dot 3: Specify system (DOWN) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[40%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(40%+2.5px)] top-[240px] w-[1px] h-[170px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(40%+14px)] top-[280px] w-[160px] flex flex-col gap-4`}>
              <p className={`text-[13px] leading-[1.6] ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                Specify system<br />architectures and enterprise<br />products
              </p>
              <div className={`w-[140px] h-[80px] rounded-[8px] overflow-hidden relative border opacity-90 ${isDark ? "border-white/5" : "border-black/5"}`}>
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80&auto=format&fit=crop" alt="System" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          {/* Dot 4: The Beginning (UP) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[54%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(54%+2.5px)] top-[60px] w-[1px] h-[180px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(54%+14px)] top-[50px] flex gap-5 w-[380px]`}>
              <div className="flex flex-col gap-2 w-[160px]">
                <h3 className={`text-[20px] font-serif leading-none mb-1 ${isDark ? "text-[#e4e4e7]" : "text-[#0f172a]"}`}>The Beginning</h3>
                <p className={`text-[12px] leading-[1.6] font-sans ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                  Complete products<br />development engineers.<br />Seamless end-to-end<br />development.
                </p>
              </div>
              <div className={`w-[140px] h-[85px] rounded-[8px] overflow-hidden relative border opacity-90 mt-2 ${isDark ? "border-white/5" : "border-black/5"}`}>
                <Image src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80&auto=format&fit=crop" alt="Beginning" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          {/* Dot 5: Scalable middleware (DOWN) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[69%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(69%+2.5px)] top-[240px] w-[1px] h-[150px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(69%+14px)] top-[280px] w-[150px] flex flex-col gap-4`}>
              <p className={`text-[13px] leading-[1.6] ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                Scalable middleware<br />team growth.
              </p>
              <div className={`w-[140px] h-[80px] rounded-[8px] overflow-hidden relative border opacity-90 ${isDark ? "border-white/5" : "border-black/5"}`}>
                <Image src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&q=80&auto=format&fit=crop" alt="Team" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          {/* Dot 6: International (DOWN) */}
          <motion.div variants={fadeUpVariant}>
            <div className="absolute left-[85%] top-[237.5px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute left-[calc(85%+2.5px)] top-[240px] w-[1px] h-[190px] bg-[#D4AF37]/50"></div>
            <div className={`absolute left-[calc(85%+14px)] top-[280px] w-[150px]`}>
              <p className={`text-[13px] leading-[1.6] ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>
                International and<br />growth teams<br />and scalable ecosystem<br />models boundaries<br />growth.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
