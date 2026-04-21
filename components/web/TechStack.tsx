"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { FaReact, FaNodeJs, FaShopify, FaDatabase, FaCloud, FaTools } from "react-icons/fa";
import { useTheme } from "../ThemeProvider";

export default function TechStack() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Cards data with relevant icons
  const cards = [
    {
      id: 1,
      title: "Frontend",
      content: "React, Next.js, Vue, Tailwind CSS",
      icon: <FaReact size={32} className="text-white" />,
      theme: "dark",
    },
    {
      id: 2,
      title: "Backend",
      content: "Node.js, Laravel, Django",
      icon: <FaNodeJs size={32} className="text-white" />,
      theme: "dark",
    },
    {
      id: 3,
      title: "eCommerce",
      content: "Shopify, WooCommerce, Magento",
      icon: <FaShopify size={32} className="text-white" />,
      theme: "dark",
    },
    {
      id: 4,
      title: "Database",
      content: "MongoDB, MySQL, PostgreSQL",
      icon: <FaDatabase size={32} className="text-gray-800" />,
      theme: "light",
    },
    {
      id: 5,
      title: "Cloud & Hosting",
      content: "AWS, Vercel, DigitalOcean",
      icon: <FaCloud size={32} className="text-gray-800" />,
      theme: "light",
    },
    {
      id: 6,
      title: "Tools & Integrations",
      content: "Stripe, Razorpay, Firebase, APIs",
      icon: <FaTools size={32} className="text-gray-800" />,
      theme: "light",
    },
  ];

  // Variants for container (stagger children)
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  // Variants for each card
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className={`w-full py-24 pb-32 overflow-hidden border-t transition-colors duration-500 ${isDark ? "bg-[#09090B] border-white/5" : "bg-[#0d0d0d] border-white/5"}`}>
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`text-3xl md:text-4xl lg:text-[2.5rem] font-serif tracking-widest text-center mb-24 uppercase ${isDark ? "text-[#e5e5e5]" : "text-white"}`}
        >
          Tech Stack
        </motion.h2>

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 w-full max-w-5xl"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              className={`p-10 rounded-xl cursor-pointer transition-all duration-300 border ${
                isDark 
                  ? (card.theme === "dark" ? "bg-[#1A1A1E] border-white/5 hover:bg-[#2A2A2C]" : "bg-white border-black/5 hover:bg-gray-100")
                  : (card.theme === "dark" ? "bg-[#7c838f] hover:bg-gray-600 border-transparent" : "bg-white hover:bg-gray-200 border-transparent")
              }`}
            >
              <div className="flex items-center mb-4">
                {/* Icon color adjustment */}
                {React.cloneElement(card.icon as React.ReactElement<{ className?: string }>, { 
                  className: isDark 
                    ? (card.theme === "dark" ? "text-[#D4AF37]" : "text-gray-800")
                    : (card.theme === "dark" ? "text-white" : "text-gray-800")
                })}
                <h3 className={`ml-4 font-serif text-[17px] md:text-[18px] font-bold ${
                  isDark 
                    ? (card.theme === "dark" ? "text-[#e5e5e5]" : "text-gray-900")
                    : (card.theme === "dark" ? "text-white" : "text-gray-900")
                }`}>
                  {card.title}
                </h3>
              </div>
              <p className={`font-serif text-[14px] md:text-[15px] leading-[1.6] whitespace-pre-line ${
                isDark 
                  ? (card.theme === "dark" ? "text-zinc-400" : "text-gray-800")
                  : (card.theme === "dark" ? "text-gray-200" : "text-gray-800")
              }`}>
                {card.content}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}