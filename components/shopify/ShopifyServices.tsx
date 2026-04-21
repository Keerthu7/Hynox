"use client";

import React from "react";

import { motion } from "framer-motion";
import { Layout, CreditCard, Truck, Zap, Wrench } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function ShopifyServices() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const features = [
    {
      title: "Complete Setup",
      description: "Launch-ready Shopify store with custom design.",
      icon: <Layout className="w-6 h-6 text-[#95bf47]" />,
    },
    {
      title: "Payment Integration",
      description: "Secure gateway setup with UPI & global support.",
      icon: <CreditCard className="w-6 h-6 text-[#95bf47]" />,
    },
    {
      title: "Shipping & Delivery",
      description: "Automated courier and tracking integration.",
      icon: <Truck className="w-6 h-6 text-[#95bf47]" />,
    },
    {
      title: "Optimization",
      description: "Speed, SEO, and conversion improvements.",
      icon: <Zap className="w-6 h-6 text-[#95bf47]" />,
    },
    {
      title: "Ongoing Support",
      description: "Continuous updates and technical maintenance.",
      icon: <Wrench className="w-6 h-6 text-[#95bf47]" />,
    },
  ];

  return (
    <div className={`min-h-screen py-20 px-6 md:px-12 lg:px-24 font-sans transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#e5e5e5]" : "bg-white text-gray-900"}`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative">

        {/* LEFT SIDE */}
        <div className="lg:w-1/3 relative">
          <div className="lg:sticky lg:top-32 flex flex-col gap-6">

           {/* Shopify Logo */}
<motion.div
  initial={{ opacity: 0, x: -60 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="flex items-center gap-4 ml-16"  // moves logo right
>
  <img
    src="https://cdn.shopify.com/assets/images/logos/shopify-bag.png"
    alt="Shopify"
    className="w-24 h-24"   // increased size
  />
</motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-lg leading-relaxed mt-4 transition-colors duration-500 ${isDark ? "text-zinc-400" : "text-gray-600"}`}
            >
              We provide end-to-end Shopify solutions. From setting up your
              store to scaling your business globally, we've got you covered.
            </motion.p>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative p-8 rounded-2xl transition-all duration-300 hover:scale-[1.03] hover:border-[#95bf47] hover:shadow-[0_10px_40px_rgba(149,191,71,0.35)] overflow-hidden border ${
                isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-gray-200"
              }`}
            >

              {/* Glow Hover Background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-r from-[#95bf47]/0 via-[#95bf47]/10 to-[#95bf47]/0"></div>

              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">

                {/* Icon */}
                <div className="bg-[#f1f5ea] p-4 rounded-xl group-hover:scale-110 transition duration-300">
                  {feature.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className={`text-2xl font-semibold font-serif ${isDark ? "text-[#e5e5e5]" : "text-gray-900"}`}>
                    {feature.title}
                  </h3>

                  <p className={`text-base md:text-lg ${isDark ? "text-zinc-400" : "text-gray-600"}`}>
                    {feature.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}