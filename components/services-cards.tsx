"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function ServicesCards() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const el = containerRef.current;
            if (!el) return;
            const elTop = el.getBoundingClientRect().top + window.scrollY;
            const scrollable = el.offsetHeight - window.innerHeight;
            if (scrollable <= 0) return;
            const p = Math.max(0, Math.min(1, (window.scrollY - elTop) / scrollable));
            setProgress(p);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const getCardStyle = (bgImage: string) => ({
        backgroundImage: `linear-gradient(rgba(13, 22, 35, 0.4), rgba(13, 22, 35, 0.85)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
        borderRadius: "20px",
        overflow: "hidden" as const,
    });

    // Phase 1: 0.0 – 0.30  → Card 1 full screen
    // Phase 2: 0.30 – 0.60 → Cards 2 & 3 split (50/50 full screen)
    // Phase 3: 0.60 – 1.0  → All 3 in final grid

    const phase1 = Math.max(0, Math.min(1, progress < 0.25 ? progress / 0.1 : (0.30 - progress) / 0.05));
    const phase2 = Math.max(0, Math.min(1, progress < 0.35 ? (progress - 0.28) / 0.08 : (0.60 - progress) / 0.06));
    const phase3 = Math.max(0, Math.min(1, (progress - 0.58) / 0.12));

    return (
        <div ref={containerRef} style={{ position: "relative", height: "600vh", background: isDark ? "#09090B" : "white", transition: "background 0.5s ease" }}>
            <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

                {/* ── PHASE 1: Card 1 large ── */}
                <div style={{
                    position: "absolute", inset: 0,
                    padding: "8% 2% 4%",
                    maxWidth: "1400px",
                    margin: "0 auto",
                    opacity: phase1,
                    pointerEvents: phase1 > 0.05 ? "auto" : "none",
                    display: "flex",
                }}>
                    <div style={{ ...getCardStyle('/enterprise_it_servers.png'), width: "100%", height: "100%", padding: "3% 5%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "16px", position: "relative" }}>
                        {/* Code bars */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                            {[32, 24, 28, 18].map((w, i) => (
                                <span key={i} style={{ display: "block", width: `${w}px`, height: "3px", background: "rgba(212,175,100,0.85)", borderRadius: "2px" }} />
                            ))}
                        </div>
                        <div>
                            <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(12px,1.2vw,16px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "8px" }}>Enterprise IT</span>
                            <h3 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(24px,3vw,42px)", fontWeight: 800, lineHeight: 1.15, marginBottom: "14px" }}>
                                Dedicated Enterprise Solutions
                            </h3>
                            <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(13px,1.2vw,16px)", lineHeight: 1.5, fontWeight: 500, maxWidth: "480px" }}>
                                Enterprise IT Systems and customises & Dedicated Businesses.
                            </p>
                        </div>
                        <div style={{ position: "absolute", bottom: "3%", right: "3%" }}>
                            <button style={{ color: "#d4af64", border: "1px solid rgba(212,175,100,0.35)", background: "rgba(212,175,100,0.07)", borderRadius: "999px", padding: "8px 20px", fontSize: "13px", fontWeight: 600, fontFamily: "'Inter',sans-serif", cursor: "pointer" }}>
                                Know More →
                            </button>
                        </div>
                    </div>
                </div>

                {/* ── PHASE 2: Cards 2 & 3 split ── */}
                <div style={{
                    position: "absolute", inset: 0,
                    padding: "8% 2% 4%",
                    maxWidth: "1400px",
                    margin: "0 auto",
                    opacity: phase2,
                    pointerEvents: phase2 > 0.05 ? "auto" : "none",
                    display: "flex",
                    gap: "2%",
                }}>
                    {/* Card 2 */}
                    <div style={{ ...getCardStyle('/abstract_ecommerce_city.png'), flex: 1, height: "100%", padding: "4%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "10px" }}>
                        <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(14px,1.5vw,20px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Exclusive</span>
                        <h4 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(20px,2.5vw,36px)", fontWeight: 800, lineHeight: 1.2 }}>Global E-commerce<br />Acceleration</h4>
                        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div style={{ ...getCardStyle('/abstract_ai_waveform.png'), flex: 1, height: "100%", padding: "4%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "10px" }}>
                        <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(14px,1.5vw,20px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Hynox Voice</span>
                        <h4 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(20px,2.5vw,36px)", fontWeight: 800, lineHeight: 1.2 }}>AI / ML</h4>
                        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}>
                            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2"><path d="M32 8C22 8 14 16 14 26c0 5 2 9.5 5.5 12.8C17 41 16 44 16 47c0 3.3 2.7 6 6 6h20c3.3 0 6-2.7 6-6 0-3-.9-6-3.5-8.2C48 35.5 50 31 50 26 50 16 42 8 32 8z" /><line x1="32" y1="8" x2="32" y2="4" /><line x1="19" y1="13" x2="15" y2="10" /><line x1="45" y1="13" x2="49" y2="10" /><line x1="14" y1="26" x2="10" y2="26" /><line x1="50" y1="26" x2="54" y2="26" /><line x1="20" y1="38" x2="44" y2="38" /><line x1="22" y1="44" x2="42" y2="44" /></svg>
                        </div>
                    </div>
                </div>

                {/* ── PHASE 3: All 3 in final grid ── */}
                <div style={{
                    position: "absolute", inset: 0,
                    padding: "8% 2% 4%",
                    maxWidth: "1400px",
                    margin: "0 auto",
                    opacity: phase3,
                    pointerEvents: phase3 > 0.05 ? "auto" : "none",
                    display: "grid",
                    gridTemplateColumns: "1.4fr 1fr",
                    gap: "2%",
                }}>
                    {/* Card 1 small */}
                    <div style={{ ...getCardStyle('/enterprise_it_servers.png'), padding: "3% 5%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "10px", position: "relative" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "8px" }}>
                            {[28, 20, 24, 16].map((w, i) => <span key={i} style={{ display: "block", width: `${w}px`, height: "3px", background: "rgba(255,255,255,0.5)", borderRadius: "2px" }} />)}
                        </div>
                        <div>
                            <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(12px,1.2vw,16px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "6px" }}>Enterprise IT</span>
                            <h3 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(18px,2vw,24px)", fontWeight: 800, lineHeight: 1.2, marginBottom: "10px" }}>Dedicated Enterprise Solutions</h3>
                            <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Inter',sans-serif", fontSize: "14px", lineHeight: 1.5, fontWeight: 500, maxWidth: "340px" }}>Enterprise IT Systems and customises & Dedicated Businesses.</p>
                        </div>
                    </div>
                    {/* Right column */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <div style={{ ...getCardStyle('/abstract_ecommerce_city.png'), flex: 1, padding: "4% 5%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "8px" }}>
                            <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(12px,1.2vw,16px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Exclusive</span>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <h4 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(14px,1.8vw,20px)", fontWeight: 800, lineHeight: 1.3 }}>Global E-commerce<br />Acceleration</h4>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
                            </div>
                        </div>
                        <div style={{ ...getCardStyle('/abstract_ai_waveform.png'), flex: 1, padding: "4% 5%", display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "8px" }}>
                            <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Inter',sans-serif", fontSize: "clamp(12px,1.2vw,16px)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Hynox Voice</span>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <h4 style={{ color: "#fff", fontFamily: "'Inter',sans-serif", fontSize: "clamp(15px,2vw,22px)", fontWeight: 800, lineHeight: 1.3 }}>AI / ML</h4>
                                <svg width="40" height="40" viewBox="0 0 64 64" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2"><path d="M32 8C22 8 14 16 14 26c0 5 2 9.5 5.5 12.8C17 41 16 44 16 47c0 3.3 2.7 6 6 6h20c3.3 0 6-2.7 6-6 0-3-.9-6-3.5-8.2C48 35.5 50 31 50 26 50 16 42 8 32 8z" /><line x1="32" y1="8" x2="32" y2="4" /><line x1="19" y1="13" x2="15" y2="10" /><line x1="45" y1="13" x2="49" y2="10" /><line x1="14" y1="26" x2="10" y2="26" /><line x1="50" y1="26" x2="54" y2="26" /><line x1="20" y1="38" x2="44" y2="38" /><line x1="22" y1="44" x2="42" y2="44" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
