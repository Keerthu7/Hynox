"use client";

import { motion } from "framer-motion";

export default function WebFooter() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-24 flex flex-col items-center overflow-hidden">
      <div className="w-full flex-col md:flex-row flex justify-between items-start md:items-end gap-12">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl md:text-3xl lg:text-[2rem] font-serif text-[#e5e5e5] leading-[1.4] max-w-2xl tracking-tight"
        >
          From startups to established brands, local or global — we build tailored web solutions that support your growth at every stage.
        </motion.h2>
        
        {/* Toggle component visualization */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="flex items-center gap-4 md:pl-8"
        >
          <div className="w-14 h-7 bg-[#22C55E] rounded-full flex items-center p-1 cursor-pointer transition-transform hover:scale-105">
            <motion.div 
              initial={{ x: 0 }}
              whileInView={{ x: 28 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8, type: "spring", stiffness: 200, damping: 20 }}
              className="w-5 h-5 bg-white rounded-full shadow-sm"
            ></motion.div>
          </div>
          <span className="text-[#e5e5e5] font-serif text-lg">Perfect Partner</span>
        </motion.div>
      </div>
    </section>
  );
}
