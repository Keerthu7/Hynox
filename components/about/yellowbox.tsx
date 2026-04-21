"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function YellowBoxSection() {
  return (
    <section className="w-full py-6 px-4 sm:px-10 bg-white">
      <div className="max-w-5xl mx-auto">

        <div className="bg-[#E5B322] rounded-[2rem] overflow-hidden grid md:grid-cols-[1.3fr_0.7fr] items-center gap-6 p-5 sm:p-6 lg:p-6 relative">

          {/* Left Content */}
          <div className="text-black flex flex-col justify-center items-center text-center h-full">

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-[1.1]"
            >
              Comprehensive Native <br /> & Cross-Platform Apps
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-black/80 text-sm sm:text-base mb-4 leading-relaxed font-bold"
            >
              We transform your ideas into powerful, <br />high-performance mobile software built for performance and scale.
            </motion.p>

            {/* Store Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >

              <button className="bg-black text-white px-2 py-1 rounded-lg flex items-center gap-3 hover:bg-gray-900 transition-colors">
                <Image
                  src="/images/app/apple-logo.svg"
                  alt="Apple"
                  width={24}
                  height={24}
                  className="invert"
                />
                <div className="text-left">
                  <p className="text-[10px] uppercase leading-none">Download on the</p>
                  <p className="text-sm font-semibold leading-tight">App Store</p>
                </div>
              </button>

              <button className="bg-black text-white px-2 py-1 rounded-lg flex items-center gap-3 hover:bg-gray-900 transition-colors">
                <Image
                  src="/images/app/google-play-logo.svg"
                  alt="Google Play"
                  width={24}
                  height={24}
                />
                <div className="text-left">
                  <p className="text-[10px] uppercase leading-none">GET IT ON</p>
                  <p className="text-sm font-semibold leading-tight">Google Play</p>
                </div>
              </button>

            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-[170px] sm:w-[190px] md:w-[210px] aspect-[1/2] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-black/10">
              <Image
                src="/images/app-preview.png"
                alt="App Preview"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-gray-700 text-base sm:text-lg mt-8 text-left leading-relaxed font-light"
        >
          High-speed and ultra-reliable development to bring your vision into reality.
          We focus on delivering seamless performance and exceptional user experiences
          that drive growth and engagement across every platform. Our team combines
          modern technologies, strategic design thinking, and scalable architecture
          to build applications that are secure, flexible, and future-ready.
        </motion.p>

      </div>
    </section>
  );
}