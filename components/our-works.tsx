"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

type WorkItem = {
    id: string;
    type: string;
    name: string;
    description: string;
    href: string;
    image: string;
};

const worksData: WorkItem[] = [
    {
        id: "food-delivery",
        type: "Custom Development",
        name: "Food delivery app",
        description: "On-demand food delivery service",
        href: "#",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "teerex",
        type: "Custom Development",
        name: "Teerex",
        description: "E-commerce platform with custom features",
        href: "#",
        image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "sugarstar",
        type: "Shopify Development",
        name: "SugarStar",
        description: "Premium confectionery online store",
        href: "#",
        image: "https://images.unsplash.com/photo-1587585697668-9e9e4a3a6d11?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "jp-interiors",
        type: "Custom Development",
        name: "JP Interiors",
        description: "Interior design and projects management app",
        href: "#",
        image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "mallika-garments",
        type: "Custom Development",
        name: "Mallika Garments",
        description: "Fashion retail business solution",
        href: "#",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "graaps",
        type: "Clothing Brand",
        name: "Graaps",
        description: "Online clothing store",
        href: "#",
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "zydenn",
        type: "Clothing Brand",
        name: "Zydenn",
        description: "Online clothing store",
        href: "#",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "kores-fabrics",
        type: "Clothing Brand",
        name: "Kores Fabrics",
        description: "Online clothing Wholesale Store",
        href: "#",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "kido-care",
        type: "Kids Clothing Brand",
        name: "Kido Care",
        description: "Online clothing store",
        href: "#",
        image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "sun-holidays",
        type: "Tours and Travel Agency",
        name: "Sun Holidays",
        description: "Travel Agency Portfolio",
        href: "#",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "twinstar",
        type: "Clothing Brand",
        name: "Twinstar",
        description: "Online clothing store",
        href: "#",
        image: "https://images.unsplash.com/photo-1467043198406-dc953a3defa0?w=600&q=80&auto=format&fit=crop",
    },
    {
        id: "livinza",
        type: "Interior Business",
        name: "Livinza",
        description: "Interior Business Portfolio",
        href: "#",
        image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80&auto=format&fit=crop",
    },
];

function WorkCard({ work, isDark }: { work: WorkItem; isDark: boolean }) {
    return (
        <a
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex-shrink-0 w-[80vw] md:w-[450px] border rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.13)] cursor-pointer ${
                isDark 
                    ? "bg-[#1a1a1a] border-white/10 hover:border-blue-500/50" 
                    : "bg-white border-[#cbd5e1] hover:border-[#4285F4]"
            }`}
        >
            {/* Image */}
            <div className="relative w-full aspect-[16/10] overflow-hidden" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #0c2340 100%)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={work.image}
                    alt={work.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest bg-[#4285F4]/90 text-white px-2.5 py-1 rounded-full">
                    {work.type}
                </span>
            </div>
            {/* Content */}
            <div className={`flex flex-col flex-1 p-6 ${isDark ? "bg-[#222222]" : "bg-white"}`}>
                <h3 className={`text-xl font-bold mb-1.5 ${isDark ? "text-white" : "text-[#0f172a]"}`}>{work.name}</h3>
                <p className={`text-sm mb-5 flex-1 ${isDark ? "text-white/60" : "text-[#475569]"}`}>{work.description}</p>
            </div>
        </a>
    );
}

export default function OurWorks() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const targetRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [contentWidth, setContentWidth] = useState(0);
    const [viewportWidth, setViewportWidth] = useState(0);

    useEffect(() => {
        const updateWidths = () => {
            if (contentRef.current) {
                setContentWidth(contentRef.current.scrollWidth);
            }
            setViewportWidth(window.innerWidth);
        };

        updateWidths();
        window.addEventListener("resize", updateWidths);
        return () => window.removeEventListener("resize", updateWidths);
    }, []);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgress, [0, 1], [0, -(contentWidth - viewportWidth)]);

    // Dynamic height based on content width - increased multiplier to slow down the scroll
    const scrollHeight = Math.max(300, (contentWidth / viewportWidth) * 250);

    return (
        <section className={`w-full ${isDark ? "bg-black" : "bg-white"}`}>
            {/* Heading - Scrolls Normally */}
            <div className="container mx-auto px-4 pt-24 pb-8 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center flex flex-col items-center w-full"
                >
                    <h2
                        className={`text-4xl md:text-7xl font-extrabold pb-2`}
                        style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em", color: isDark ? "white" : "black" }}
                    >
                        our <span className="text-[#4285F4]">works</span>
                    </h2>
                    <p className={`mt-4 text-lg max-w-2xl ${isDark ? "text-white/60" : "text-gray-600"}`}>
                        Innovative solutions crafted with precision and passion. Explore our latest projects across various industries.
                    </p>
                </motion.div>
            </div>

            {/* Sticky Scrolling Track */}
            <div ref={targetRef} className="relative" style={{ height: `${scrollHeight}vh` }}>
                <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                    <motion.div 
                        ref={contentRef}
                        style={{ x, display: "flex", gap: "2rem" }} 
                        className="px-[10vw]"
                    >
                        {worksData.map((work) => (
                            <WorkCard key={work.id} work={work} isDark={isDark} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
