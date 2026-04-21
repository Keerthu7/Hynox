"use client";
import React from 'react';
import { Settings, Rocket, Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from "../ThemeProvider";

export default function ShopifyApproach() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const services = [
    {
      title: 'Store Development',
      description: 'Custom Shopify stores built with scalable architecture and performance-first approach.',
      icon: <Settings className="w-6 h-6 mr-3" strokeWidth={2.5} />,
      bgColor: 'bg-[#e7e3d5]', 
      textColor: 'text-[#1a1a1a]',
      iconColor: 'text-[#1a1a1a]',
    },
    {
      title: 'Store Optimization',
      description: 'Speed, checkout flow, mobile responsiveness, and UX improvements.',
      icon: <Rocket className="w-6 h-6 mr-3 fill-current" strokeWidth={1.5} />,
      bgColor: 'bg-[#5c8fd6]', 
      textColor: 'text-[#111111]',
      iconColor: 'text-[#111111]',
    },
    {
      title: 'Digital Marketing',
      description: 'Marketing and sales campaigns.',
      icon: <Target className="w-6 h-6 mr-3" strokeWidth={2} />,
      bgColor: 'bg-[#222325]', 
      textColor: 'text-[#eaeaea]',
      iconColor: 'text-[#dcb053]', 
    },
    {
      title: 'Growth Support',
      description: 'Continuous improvements based on performance insights.',
      icon: <TrendingUp className="w-6 h-6 mr-3" strokeWidth={2.5} />,
      bgColor: 'bg-[#dcb053]', 
      textColor: 'text-[#1a1a1a]',
      iconColor: 'text-[#1a1a1a]',
    },
  ];

  return (
    <div className={`flex flex-col items-center justify-center p-6 sm:p-12 font-serif overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-white"}`}>
      {/* Header Animation - Fades in from top */}
      <motion.h2 
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className={`text-4xl md:text-5xl mb-12 tracking-wide ${isDark ? "text-[#e5e5e5]" : "text-[#1a2542]"}`}
      >
        What We Do
      </motion.h2>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl w-full">
        {services.map((service, index) => {
          // Check if the box is on the left (even index: 0, 2) or right (odd index: 1, 3)
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={index}
              // Starts off-screen left (-100px) or right (100px) and invisible
              initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
              
              // Animates to center and becomes visible when scrolled into view
              whileInView={{ opacity: 1, x: 0 }}
              
              // once: false means it will animate every time it comes into view
              viewport={{ once: false, amount: 0.2 }}
              
              // Animation speed and smoothness
              transition={{ duration: 0.6, ease: "easeOut" }}
              
              className={`${service.bgColor} ${service.textColor} p-8 md:p-10 flex flex-col justify-start rounded-sm shadow-sm`}
            >
              <div className="flex items-center mb-6">
                <span className={`${service.iconColor}`}>
                  {service.icon}
                </span>
                <h3 className="text-2xl font-semibold tracking-wide">
                  {service.title}
                </h3>
              </div>
              <p className="text-[1.1rem] leading-relaxed opacity-90 max-w-[90%]">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}