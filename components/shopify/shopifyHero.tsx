"use client";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function ShopifyHero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-32 px-6 font-serif transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#e5e5e5]" : "bg-white text-black"}`}>
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.4 }}
          className="text-[clamp(32px,5vw,56px)] leading-tight mb-16"
        >
          Build a High-Converting Shopify Store That
          <br />
          Scales With Your Brand
        </motion.h1>

        {/* Row */}
        <div className="flex flex-wrap items-start gap-10 ml-24">

          {/* Shopify Logo */}
          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ amount: 0.4 }}
          >
            <img
              src="https://cdn.shopify.com/assets/images/logos/shopify-bag.png"
              alt="Shopify"
              className="w-[140px]"
            />
          </motion.div>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ amount: 0.4 }}
            className={`max-w-xl text-[16px] leading-8 ${isDark ? "text-zinc-400" : "text-gray-600"}`}
          >
            HYNOX builds powerful Shopify experiences that combine strategic
            design, clean development, and performance optimization. We help
            growing and enterprise brands create scalable storefronts that
            deliver seamless user journeys and sustainable revenue growth.
          </motion.p>

        </div>

      </div>
    </section>
  );
}