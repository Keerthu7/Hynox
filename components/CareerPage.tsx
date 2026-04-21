"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useTheme } from "./ThemeProvider";

type Job = {
    id: string;
    title: string;
    description: string;
    tags: { text: string; colorClass: string; bgClass: string }[];
    requirements: string[];
};

const jobsData: Job[] = [
    {
        id: "fs-intern",
        title: "Full Stack Developer Intern",
        description: "Work on real-time web applications, scalable backend systems, and UI development.",
        tags: [
            { text: "Tech", colorClass: "text-[#3b82f6]", bgClass: "bg-[#3b82f6]/10 border-[#3b82f6]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Knowledge of HTML, CSS, JS",
            "Basic understanding of Node / React",
            "Database fundamentals"
        ]
    },
    {
        id: "flutter-intern",
        title: "Flutter Developer Intern",
        description: "Develop cross-platform mobile applications with modern UI and performance focus.",
        tags: [
            { text: "Tech", colorClass: "text-[#3b82f6]", bgClass: "bg-[#3b82f6]/10 border-[#3b82f6]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Flutter & Dart basics",
            "REST API integration",
            "Firebase knowledge"
        ]
    },
    {
        id: "content-intern",
        title: "Content Writer Intern",
        description: "Create engaging tech content, blogs, social media copies, and branding materials.",
        tags: [
            { text: "Marketing", colorClass: "text-[#a855f7]", bgClass: "bg-[#a855f7]/10 border-[#a855f7]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Strong English writing",
            "SEO basics",
            "Creative storytelling"
        ]
    },
    {
        id: "design-intern",
        title: "Editing & Graphic Design Intern",
        description: "Design posters, reels, brand creatives, and promotional visuals.",
        tags: [
            { text: "Design", colorClass: "text-[#ec4899]", bgClass: "bg-[#ec4899]/10 border-[#ec4899]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Adobe Illustrator / Photoshop",
            "Basic video editing"
        ]
    },
    {
        id: "sales-intern",
        title: "Sales Executive Intern",
        description: "Connect with clients, generate leads, and support business growth strategies.",
        tags: [
            { text: "Sales", colorClass: "text-[#22c55e]", bgClass: "bg-[#22c55e]/10 border-[#22c55e]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Communication skills",
            "Basic business knowledge"
        ]
    },
    {
        id: "digital-marketing-intern",
        title: "Digital Marketing Intern",
        description: "Work on performance marketing, branding campaigns, and analytics tracking.",
        tags: [
            { text: "Marketing", colorClass: "text-[#a855f7]", bgClass: "bg-[#a855f7]/10 border-[#a855f7]/30" },
            { text: "Internship", colorClass: "text-[#06b6d4]", bgClass: "bg-[#06b6d4]/10 border-[#06b6d4]/30" }
        ],
        requirements: [
            "Social media knowledge",
            "SEO basics"
        ]
    }
];

export default function CareerPage() {
    const pathname = usePathname();
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

    const openPreview = (job: Job) => setSelectedJob(job);
    const closePreview = () => setSelectedJob(null);

    const openApply = (job: Job) => {
        setSelectedJob(job);
        setIsApplyModalOpen(true);
    };
    const closeApply = () => {
        setIsApplyModalOpen(false);
        setSelectedJob(null);
    };

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`min-h-screen pt-28 pb-24 px-6 md:px-12 lg:px-24 xl:px-32 font-sans relative overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#09090B] text-[#f4f4f5]" : "bg-white text-gray-900"}`}
        >
            <div className="max-w-[1240px] mx-auto">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-14"
                >
                    <h1 className={`text-[44px] md:text-[54px] font-serif mb-4 leading-tight tracking-[0.02em] ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>Join Our Team</h1>
                    <p className={`text-[16px] font-light max-w-2xl leading-relaxed ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
                        Shape the future with us. Explore our open internship roles and kickstart your career.
                    </p>
                </motion.div>

                {/* 3-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {jobsData.map((job, idx) => {
                        const col = idx % 3;
                        const xOffset = col === 0 ? -60 : col === 2 ? 60 : 0;
                        const yOffset = col === 1 ? 30 : 0;
                        return (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: xOffset, y: yOffset }}
                                whileInView={{ opacity: 1, x: 0, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.65, delay: (idx % 3) * 0.08, ease: "easeOut" }}
                                className={`rounded-[16px] p-8 flex flex-col h-full transition-colors border ${
                                    isDark ? "bg-[#161618] border-[#27272a] hover:border-[#3f3f46]" : "bg-white border-gray-100 hover:border-gray-200 shadow-sm"
                                }`}
                            >
                                <h3 className={`text-xl font-bold mb-3 ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>{job.title}</h3>
                                <p className={`text-[13px] leading-relaxed mb-6 flex-1 ${isDark ? "text-[#a1a1aa]" : "text-[#475569]"}`}>
                                    {job.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {job.tags.map((tag, tIdx) => (
                                        <span
                                            key={tIdx}
                                            className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${tag.bgClass} ${tag.colorClass}`}
                                        >
                                            {tag.text}
                                        </span>
                                    ))}
                                </div>

                                {/* Requirements */}
                                <div className="mb-10">
                                    <p className={`text-[13px] font-semibold mb-3 ${isDark ? "text-[#e4e4e7]" : "text-gray-900"}`}>Key Requirements:</p>
                                    <ul className="space-y-2.5">
                                        {job.requirements.map((req, rIdx) => (
                                            <li key={rIdx} className="flex items-start gap-3">
                                                <div className="w-[5px] h-[5px] rounded-full bg-[#06b6d4] shrink-0 mt-[7px]"></div>
                                                <span className={`text-[13px] leading-tight ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#27272a]/50">
                                    <button
                                        onClick={() => openPreview(job)}
                                        className="text-[#06b6d4] text-[13px] font-semibold hover:text-[#0891b2] transition-colors"
                                    >
                                        Preview Role
                                    </button>
                                    <button
                                        onClick={() => openApply(job)}
                                        className="bg-[#06b6d4] text-[#111111] px-6 py-2 rounded-full text-[13px] font-bold hover:bg-[#22d3ee] transition-colors shadow-[0_2px_10px_rgba(6,182,212,0.2)]"
                                    >
                                        Apply Now
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>

            {/* Preview Role Modal */}
            <AnimatePresence>
                {selectedJob && !isApplyModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={closePreview}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className={`relative w-full max-w-lg rounded-[24px] p-8 md:p-10 shadow-2xl border ${
                                isDark ? "bg-[#161618] border-[#27272a]" : "bg-white border-white"
                            }`}
                        >
                            <button onClick={closePreview} className={`absolute top-6 right-6 hover:text-[#e4e4e7] ${isDark ? "text-[#71717a]" : "text-gray-400"}`}>
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            <h3 className={`text-2xl font-bold mb-2 pr-8 ${isDark ? "text-[#e4e4e7]" : "text-[#1a2542]"}`}>{selectedJob.title}</h3>

                            <div className="flex gap-2 mb-6">
                                {selectedJob.tags.map((tag, i) => (
                                    <span key={i} className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${tag.bgClass} ${tag.colorClass}`}>
                                        {tag.text}
                                    </span>
                                ))}
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className={`text-[15px] font-semibold mb-2 ${isDark ? "text-[#f4f4f5]" : "text-gray-900"}`}>About the Role</h4>
                                    <p className={`text-[14px] leading-relaxed ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>{selectedJob.description}</p>
                                </div>

                                <div>
                                    <h4 className={`text-[15px] font-semibold mb-3 ${isDark ? "text-[#f4f4f5]" : "text-gray-900"}`}>Requirements</h4>
                                    <ul className="space-y-3">
                                        {selectedJob.requirements.map((req, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] shrink-0 mt-1.5"></div>
                                                <span className={`text-[14px] leading-relaxed ${isDark ? "text-[#a1a1aa]" : "text-gray-600"}`}>{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className={`mt-10 pt-6 border-t ${isDark ? "border-[#27272a]" : "border-gray-100"}`}>
                                <button
                                    onClick={() => setIsApplyModalOpen(true)}
                                    className="w-full bg-[#06b6d4] text-[#111111] py-3.5 rounded-full text-[15px] font-bold hover:bg-[#22d3ee] transition-colors shadow-[0_4px_14px_rgba(6,182,212,0.25)]"
                                >
                                    Apply for this Role
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Apply Now Form Modal */}
            <AnimatePresence>
                {isApplyModalOpen && selectedJob && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/70 backdrop-blur-md"
                            onClick={closeApply}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-xl bg-[#161618] border border-[#27272a] rounded-[24px] p-8 md:p-10 shadow-2xl"
                        >
                            <button onClick={closeApply} className="absolute top-6 right-6 text-[#71717a] hover:text-[#e4e4e7]">
                                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-[#e4e4e7] mb-2">Application Form</h3>
                                <p className="text-[#a1a1aa] text-[14px]">Applying for <span className="text-[#06b6d4] font-semibold">{selectedJob.title}</span></p>
                            </div>

                            <form className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-[13px] text-[#a1a1aa] font-medium ml-1">Full Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full bg-[#111111] border border-[#27272a] rounded-[10px] px-4 py-3 text-[14px] text-gray-200 placeholder-[#52525b] outline-none focus:border-[#06b6d4] transition-colors" />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-[13px] text-[#a1a1aa] font-medium ml-1">Email Address</label>
                                        <input type="email" placeholder="john@example.com" className="w-full bg-[#111111] border border-[#27272a] rounded-[10px] px-4 py-3 text-[14px] text-gray-200 placeholder-[#52525b] outline-none focus:border-[#06b6d4] transition-colors" />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[13px] text-[#a1a1aa] font-medium ml-1">Phone Number</label>
                                    <input type="tel" placeholder="+91 98765 43210" className="w-full bg-[#111111] border border-[#27272a] rounded-[10px] px-4 py-3 text-[14px] text-gray-200 placeholder-[#52525b] outline-none focus:border-[#06b6d4] transition-colors" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[13px] text-[#a1a1aa] font-medium ml-1">Portfolio / Resume Link</label>
                                    <input type="url" placeholder="https://yourportfolio.com" className="w-full bg-[#111111] border border-[#27272a] rounded-[10px] px-4 py-3 text-[14px] text-gray-200 placeholder-[#52525b] outline-none focus:border-[#06b6d4] transition-colors" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[13px] text-[#a1a1aa] font-medium ml-1">Why should we hire you?</label>
                                    <textarea placeholder="Tell us about your experience..." className="w-full bg-[#111111] border border-[#27272a] rounded-[10px] px-4 py-3 text-[14px] text-gray-200 placeholder-[#52525b] outline-none focus:border-[#06b6d4] transition-colors resize-none min-h-[100px]"></textarea>
                                </div>

                                <div className="pt-4">
                                    <button type="button" className="w-full bg-[#06b6d4] text-[#111111] py-3.5 rounded-full text-[15px] font-bold hover:bg-[#22d3ee] transition-colors shadow-[0_4px_14px_rgba(6,182,212,0.25)]">
                                        Submit Application
                                    </button>
                                </div>
                            </form>

                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
