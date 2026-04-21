"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function OurApproach() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const steps = [
    { label: "Discover", icon: "💡" },
    { label: "Strategize", icon: "♟️" },
    { label: "Wireframe", icon: "📄" },
    { label: "Prototype", icon: "📱" },
    { label: "Design & Develop", icon: "🛠️" }
  ];

  return (
    <section className={`w-full py-28 px-6 transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-black"}`}>
      <div className="max-w-6xl mx-auto">

        {/* Info Box */}
        <div className={`rounded-2xl shadow-xl px-10 py-16 -mt-10 transition-colors duration-500 border ${
          isDark ? "bg-[#1C1C1E] border-white/5 shadow-2xl" : "bg-white border-black/5"
        }`}>

          {/* Title */}
          <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? "text-[#e5e5e5]" : "text-[#1C2638]"}`}>
            Our Approach
          </h2>

          {/* Timeline */}
          <div className="relative">

            {/* Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-12 left-0 w-full h-[2px] bg-gray-300 origin-left"
            ></motion.div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-10 relative">

              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                  className="flex flex-col items-center text-center group"
                >

                  {/* Circle */}
                  <div className={`
                    w-20 h-20
                    rounded-full
                    flex items-center justify-center
                    text-3xl
                    border
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:bg-blue-500
                    group-hover:text-white
                    group-hover:shadow-lg
                    ${isDark ? "bg-[#2A2A2C] border-white/5" : "bg-gray-100 border-gray-200"}
                  `}>
                    {step.icon}
                  </div>

                  {/* Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ delay: index * 0.2, duration: 0.5, ease: "easeOut" }}
                    className="w-3 h-3 bg-blue-500 rounded-full mt-6"
                  ></motion.div>

                  {/* Label */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ delay: index * 0.25, duration: 0.6, ease: "easeOut" }}
                    className={`mt-4 font-semibold text-[15px] ${isDark ? "text-[#e5e5e5]" : "text-[#1C2638]"}`}
                  >
                    {step.label}
                  </motion.p>

                </motion.div>
              ))}

            </div>

          </div>
        </div>

        {/* Bottom Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-between gap-10 mt-12"
        >

          {/* Left Text */}
          <p className={`text-lg leading-relaxed max-w-xl transition-colors duration-500 ${isDark ? "text-zinc-400" : "text-gray-300"}`}>
            From startups to established brands, local or global — we build
            tailored web solutions that support your growth at every stage.
          </p>

          {/* Right Tick */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
              <Check className="text-white w-6 h-6"/>
            </div>
            <span className="text-white text-lg font-medium">
              Perfect Partner
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}