"use client";

import { motion, Variants } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function AppApproach() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const steps = [
    { label: "Discover", icon: "💡" },
    { label: "Strategize", icon: "♟️" },
    { label: "Wireframe", icon: "📄" },
    { label: "Prototype", icon: "📱" },
    { label: "Design & Develop", icon: "🛠️" }
  ];

  // Type-safe variants
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const stepVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className={`w-full py-28 px-6 transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-black"}`}>
      <div className="max-w-6xl mx-auto">

        {/* Info Box */}
        <div className={`rounded-2xl shadow-xl px-10 py-16 -mt-10 transition-colors duration-500 border ${
          isDark ? "bg-[#1C1C1E] border-white/5 shadow-2xl" : "bg-white border-black/5"
        }`}>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`text-4xl font-bold text-center mb-16 ${isDark ? "text-[#e5e5e5]" : "text-[#1C2638]"}`}
          >
            Our Approach
          </motion.h2>

          {/* Timeline */}
          <div className="relative">
            {/* Line */}
            <div className="absolute top-12 left-0 w-full h-[2px] bg-gray-300"></div>

            {/* Steps */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-5 gap-10 relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={containerVariants} // ✅ type-safe
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={stepVariants} // ✅ type-safe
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
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-6"></div>

                  {/* Label */}
                  <p className={`mt-4 font-semibold text-[15px] ${isDark ? "text-[#e5e5e5]" : "text-[#1C2638]"}`}>
                    {step.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}