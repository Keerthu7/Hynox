"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useTheme } from "./ThemeProvider";

type WorkItem = {
    id: string;
    type: string;
    name: string;
    description: string;
    image: string;
    tags: string[];
};

const worksData: WorkItem[] = [
    {
        id: "jp-interiors",
        type: "Custom Development",
        name: "JP GROUPS",
        description: "Application development for administration",
        image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=700&q=80&auto=format&fit=crop",
        tags: ["IOS", "ANDROID", "WEB"],
    },
    {
        id: "food-delivery",
        type: "Custom Development",
        name: "Food Delivery App",
        description: "On-demand food delivery service with real-time tracking and seamless UX",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=700&q=80&auto=format&fit=crop",
        tags: ["IOS", "ANDROID"],
    },
    {
        id: "teerex",
        type: "Custom Development",
        name: "Teerex",
        description: "E-commerce platform with custom features and high-performance storefront",
        image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB", "SHOPIFY"],
    },
    {
        id: "sugarstar",
        type: "Shopify Development",
        name: "SugarStar",
        description: "Premium confectionery online store with full Shopify customization",
        image: "https://images.unsplash.com/photo-1587585697668-9e9e4a3a6d11?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB", "SHOPIFY"],
    },
    {
        id: "sun-holidays",
        type: "Tours and Travel Agency",
        name: "Sun Holidays",
        description: "Travel agency portfolio with modern design and booking integration",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB"],
    },
    {
        id: "mallika-garments",
        type: "Custom Development",
        name: "Mallika Garments",
        description: "Fashion retail business solution with inventory and ordering system",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB", "ANDROID"],
    },
    {
        id: "graaps",
        type: "Clothing Brand",
        name: "Graaps",
        description: "Online clothing store with smooth checkout and product discovery",
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB"],
    },
    {
        id: "zydenn",
        type: "Clothing Brand",
        name: "Zydenn",
        description: "Modern online clothing store with curated collections",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB"],
    },
    {
        id: "livinza",
        type: "Interior Business",
        name: "Livinza",
        description: "Interior business portfolio with project showcase and client portal",
        image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=700&q=80&auto=format&fit=crop",
        tags: ["WEB"],
    },
];

export default function WorksPage() {
    const pathname = usePathname();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`min-h-screen pt-28 pb-24 px-6 md:px-12 lg:px-24 xl:px-32 font-sans overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#f4f4f5]" : "bg-white text-gray-900"}`}
        >
            <div className="max-w-[1200px] mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center flex flex-col items-center" 
                >
                    <h1 className={`text-[44px] md:text-[54px] font-serif mb-4 leading-tight tracking-[0.02em] ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>Our Works</h1>
                    <p className={`text-[16px] font-light max-w-2xl leading-relaxed ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
                        A showcase of our projects — from mobile apps to web platforms, built with precision and care.
                    </p>
                </motion.div>

                {/* Alternating Rows (Zig-Zag Layout) */}
                <div className="space-y-0">
                    {worksData.map((work, idx) => {
                        const isEven = idx % 2 === 0;
                        const isFirst = idx === 0; // Check if it's the very first item
                        
                        return (
                            <div
                                key={work.id}
                                className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 last:border-b-0 ${
                                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                                } ${
                                    // Remove top padding for the first item to eliminate the extra space
                                    isFirst ? 'pb-14 md:pb-20 pt-2' : 'py-14 md:py-20'
                                } ${isDark ? "border-b border-[#27272a]/40" : "border-b border-gray-100"}`}
                            >
                                {/* Image Box */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className="w-full md:w-1/2 rounded-[16px] overflow-hidden shrink-0"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={work.image}
                                        alt={work.name}
                                        className="w-full h-[280px] md:h-[340px] object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
                                    />
                                </motion.div>

                                {/* Text Box */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                                    className="w-full md:w-1/2 flex flex-col items-start"
                                >
                                    <span className={`inline-block text-[11px] font-bold uppercase tracking-[0.1em] mb-4 px-3 py-1 rounded-full ${isDark ? "text-[#71717a] bg-[#27272a]/60" : "text-gray-500 bg-gray-100"}`}>
                                        {work.type}
                                    </span>
                                    
                                    <h2 className={`text-[28px] md:text-[36px] font-bold mb-4 leading-tight ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>
                                        {work.name}
                                    </h2>
                                    
                                    <p className={`text-[16px] leading-relaxed mb-8 ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
                                        {work.description}
                                    </p>

                                    {/* Platform Tags */}
                                    <div className="flex flex-wrap gap-3">
                                        {work.tags.map((tag, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className={`px-4 py-1.5 rounded-full border text-[12px] font-semibold tracking-wide transition-all duration-300 ${
                                                    isDark 
                                                    ? "border-[#3f3f46] text-[#a1a1aa] hover:border-[#71717a] hover:text-[#e4e4e7] hover:bg-[#27272a]/40" 
                                                    : "border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50"
                                                }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </motion.div>
    );
}