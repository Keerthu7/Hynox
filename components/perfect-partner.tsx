"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";

export default function PerfectPartner() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const el = containerRef.current;
            if (!el) return;
            const elTop = el.getBoundingClientRect().top + window.scrollY;
            const elHeight = el.offsetHeight;
            const scrollable = elHeight - window.innerHeight;
            if (scrollable <= 0) return;
            const scrolled = window.scrollY - elTop;
            const p = Math.max(0, Math.min(1, scrolled / scrollable));
            setProgress(p);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Text animations based on scroll progress
    const textOpacity =
        progress < 0.15
            ? progress / 0.15
            : progress > 0.65
                ? Math.max(0, 1 - (progress - 0.65) / 0.2)
                : 1;

    const textScale = progress < 0.15 ? 0.9 + (progress / 0.15) * 0.1 : 1;

    // Image animations
    const imgProgress = progress < 0.30 ? 0 : Math.min(1, (progress - 0.30) / 0.40);
    const imgDelays = [0, 0.15, 0.3];
    
    // Set rotations to 0 for perfectly straight images
    const rotations = [0, 0, 0]; 

    const getImgStyle = (i: number) => {
        const p = Math.max(0, Math.min(1, (imgProgress - imgDelays[i]) / 0.6));
        return {
            opacity: p,
            // Slides up smoothly from 120px
            transform: `translateY(${(1 - p) * 120}px) rotate(${rotations[i]}deg)`,
            willChange: "transform, opacity",
        };
    };

    return (
        <div ref={containerRef} style={{ position: "relative", height: "350vh", background: isDark ? "#09090B" : "#F8FAFC", transition: "background 0.5s ease" }}>
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                {/* PERFECT . PARTNER text */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: Math.max(0, textOpacity),
                        transform: `scale(${textScale})`,
                        transition: "opacity 0.1s ease-out",
                        pointerEvents: "none",
                        zIndex: 10,
                    }}
                >
                    <h2
                        style={{
                            fontSize: "clamp(32px, 6vw, 84px)", // Increased font size slightly
                            fontWeight: 900,
                            color: isDark ? "#ffffff" : "#1a2542",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            textAlign: "center",
                            lineHeight: 1,
                            fontFamily: "'Inter', sans-serif",
                            margin: 0,
                            transition: "color 0.5s ease"
                        }}
                    >
                        PERFECT
                        <span style={{ color: "#4285F4", margin: "0 20px" }}>.</span>
                        PARTNER
                    </h2>
                    <p
                        style={{
                            marginTop: "24px",
                            color: isDark ? "rgba(156,163,175,1)" : "#475569",
                            fontSize: "clamp(16px, 1.8vw, 22px)", // Increased font size
                            maxWidth: "600px",
                            textAlign: "center",
                            fontWeight: 500,
                            padding: "0 16px",
                            fontFamily: "'Inter', sans-serif",
                            transition: "color 0.5s ease"
                        }}
                    >
                        We don&apos;t just build products — we become your strategic growth partner from day one.
                    </p>
                </div>

                {/* 3 Large Straight Image cards */}
                <div
                    style={{
                        position: "relative",
                        zIndex: 20,
                        display: "flex",
                        alignItems: "center", // Changed to center for a cleaner look
                        justifyContent: "center",
                        gap: "clamp(16px, 3vw, 48px)", // Increased gap for larger images
                        width: "100%",
                        padding: "0 24px",
                        marginTop: "120px", // Pushes images down so they don't cover text initially
                    }}
                >
                    {["/hero-saas.png", "/hero-image.png", "/hero-saas-fullscreen.png"].map((src, i) => (
                        <div
                            key={i}
                            style={{
                                position: "relative",
                                // Increased width and height significantly
                                width: "clamp(220px, 28vw, 420px)", 
                                aspectRatio: "4/5",
                                borderRadius: "24px", // Smoother corners
                                overflow: "hidden",
                                boxShadow: "0 50px 120px rgba(0,0,0,0.9)",
                                flexShrink: 0,
                                border: "1px solid rgba(255,255,255,0.1)", // Added subtle border
                                ...getImgStyle(i),
                            }}
                        >
                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.4))", zIndex: 10 }} />
                            <Image 
                                src={src} 
                                alt={`Work ${i + 1}`} 
                                fill 
                                style={{ objectFit: "cover" }} 
                                unoptimized 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}