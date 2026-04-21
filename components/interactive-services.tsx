"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

type ServiceData = {
    id: string;
    title: string;
    icon: React.ReactNode;
    href: string;
    tags: string[];
    image: string;
};

const servicesData: ServiceData[] = [
    // ... (Unga servicesData apdiye irukkum, na edhum change pannala)
    {
        id: "web",
        title: "Web Development",
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="2" y1="7" x2="22" y2="7" />
                <line x1="16" y1="21" x2="16" y2="17" />
                <line x1="8" y1="21" x2="8" y2="17" />
                <line x1="4" y1="21" x2="20" y2="21" />
            </svg>
        ),
        href: "/web",
        tags: ["Web", "UI/UX", "Frontend", "Backend", "React", "Next.js"],
        image: "/diagram_web_dev.png"
    },
    {
        id: "app",
        title: "App Development",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
        ),
        href: "/app",
        tags: ["App", "Native", "iOS", "Android", "React Native", "Flutter"],
        image: "/diagram_app_dev.png"
    },
    {
        id: "shopify",
        title: "Shopify Development",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
            </svg>
        ),
        href: "/shopify",
        tags: ["Shopify", "E-commerce", "Custom Themes", "Shopify Plus"],
        image: "/circle_shopify.png"
    },
    {
        id: "custom",
        title: "Custom Software",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
        ),
        href: "/custom",
        tags: ["Custom Software", "SaaS platforms", "Enterprise Solutions", "Automation"],
        image: "/circle_custom_software.png"
    }
];

export default function InteractiveServices() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    return (
        <section className={`w-full min-h-[80vh] py-20 px-4 md:px-8 lg:px-12 flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#e5e5e5]" : "bg-[#F8FAFC] text-gray-900"}`}>
            <div className="w-full max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className={`text-3xl md:text-5xl font-extrabold mb-4 ${isDark ? "text-[#e5e5e5]" : "text-[#1a2542]"}`} style={{ fontFamily: "'Inter', sans-serif" }}>Our Expertise</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-4xl mx-auto">
                    {servicesData.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            
                            // Inga dhaan change panniruken 👇 once: false nu aakiten
                            viewport={{ once: false, margin: "-50px" }} 
                            
                            transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.1 }}
                            className="h-full flex flex-col"
                        >
                            <Link
                                href={service.href}
                                className={`group relative transition-all duration-500 rounded-2xl md:rounded-[32px] p-6 lg:p-10 flex flex-col justify-between cursor-pointer overflow-hidden transform hover:-translate-y-2 hover:scale-[1.02] shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgba(66,133,244,0.3)] border ${
                                    isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-gray-100"
                                } h-full flex-1`}
                                style={{ minHeight: "340px" }}
                            >
                                <div className="flex flex-row justify-between items-start h-full gap-4">
                                    <div className="flex flex-col flex-1 z-20">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className={`transition-transform duration-500 transform group-hover:scale-110 flex-shrink-0 ${isDark ? "text-[#a1b4d0] group-hover:text-[#4285F4]" : "text-gray-400 group-hover:text-blue-500"}`}>
                                                {service.icon}
                                            </div>
                                            <h3 className={`text-xl md:text-2xl font-bold font-['Inter'] tracking-wide transition-colors duration-500 group-hover:text-[#4285F4] ${isDark ? "text-[#e5e5e5]" : "text-[#1a2542]"}`}>{service.title}</h3>
                                        </div>
                                        <ul className={`space-y-2 md:space-y-3 mb-8 flex-grow ${isDark ? "text-zinc-400" : "text-gray-600"}`}>
                                            {service.tags.slice(0, 4).map((tag, idx) => (
                                                <li key={idx} className="flex items-center gap-3 text-sm md:text-base">
                                                    <div className="w-2 h-2 rounded-sm bg-[#4285F4] flex-shrink-0 opacity-80" />
                                                    <span>{tag}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="hidden sm:flex relative w-24 h-24 lg:w-40 lg:h-40 flex-shrink-0 items-center justify-center p-2 mt-2">
                                        <div className="relative w-full h-full transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-700 drop-shadow-[0_10px_15px_rgba(66,133,244,0.3)]">
                                            <Image src={service.image} alt={service.title} fill className="object-contain" />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end mt-4 relative z-20">
                                    <div className="px-5 py-2 border border-[#4285F4] text-[#4285F4] rounded-lg text-sm md:text-base font-semibold group-hover:bg-[#4285F4] group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                                        Know more <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}