"use client";

import { motion } from "framer-motion";

export default function SmartDesign() {
  return (
    <section className="w-full px-4 md:px-8 py-12 md:py-24 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto relative">

        {/* Main Yellow Background Block */}
        <motion.div 
          initial={{ opacity: 0, x: -100, scale: 0.95 }} // slide in from left
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }} // scroll triggers animation again
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full bg-[#D4A353] relative flex flex-col md:flex-row justify-between p-8 md:p-16 lg:p-24 min-h-[400px]"
        >

          {/* Top-Left Black Curve Shape */}
          <motion.div 
            initial={{ x: "-120%", y: "-100%" }}
            whileInView={{ x: "-30%", y: "-30%" }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-black rounded-br-[100px]"
          />

          {/* Left Side: Gray Stat Box */}
          <div className="flex-1 flex items-end mt-32 md:mt-0 relative z-10 pl-4 md:pl-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} // slide in from left
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="bg-[#D9D9D9] w-40 h-40 md:w-48 md:h-48 flex flex-col justify-center items-start p-6 md:p-8"
            >
              <span className="text-xl md:text-2xl font-serif text-[#111] leading-tight mb-1">180%</span>
              <span className="text-sm md:text-base font-serif text-[#111] leading-tight">SALES</span>
              <span className="text-sm md:text-base font-serif text-[#111] leading-tight">INCREASES</span>
            </motion.div>
          </div>

          {/* Right Side: Text and Button */}
          <div className="flex-1 flex flex-col justify-center items-start md:items-start mt-16 md:mt-0 relative z-10 md:pr-12 lg:pr-24">
            <div className="flex flex-col gap-6 max-w-md">

              {/* Paragraph */}
              <motion.p 
                initial={{ opacity: 0, x: 50 }} // slide in from right
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-[15px] md:text-[17px] leading-[1.7] font-serif text-[#111]"
              >
                Smart design isn't just<br />
                visual — it drives decisions.<br />
                A well-structured interface<br />
                enhances credibility,<br />
                improves user flow,<br />
                <br />
                and directly increases<br />
                revenue.
              </motion.p>

              {/* Button */}
              <motion.button 
                initial={{ opacity: 0, x: 50 }} // slide in from right
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="bg-[#3B82F6] text-white px-8 py-3.5 rounded-full font-serif text-[13px] md:text-[14px] tracking-wide mt-4 w-max hover:bg-[#2563EB] transition-colors shadow-lg"
              >
                SCHEDULE THE CALL
              </motion.button>

            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}