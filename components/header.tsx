"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";

const dots = [
    { color: "#4285F4" }, // blue
    { color: "#EA4335" }, // red
    { color: "#34A853" }, // green
    { color: "#FBBC05" }, // yellow
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const dropdownContainerStyle = (isActive: boolean): React.CSSProperties => ({
        position: "absolute",
        top: "100%",
        left: "50%",
        transform: "translateX(-50%)",
        paddingTop: "10px",
        display: isActive ? "block" : "none",
        zIndex: 100,
    });

    const isDark = theme === "dark";

    const menuBoxStyle: React.CSSProperties = {
        background: isDark ? "#1a1a1c" : "#ffffff",
        border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
        borderRadius: "14px",
        padding: "8px",
        minWidth: "210px",
        boxShadow: isDark ? "0 15px 35px rgba(0,0,0,0.7)" : "0 15px 35px rgba(0,0,0,0.1)",
    };

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            style={{
                background: scrolled 
                    ? (isDark ? "rgba(10,10,10,0.8)" : "rgba(255,255,255,0.8)") 
                    : "transparent",
                backdropFilter: scrolled ? "blur(18px)" : "none",
                WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
                borderBottom: scrolled 
                    ? (isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)")
                    : "none",
            }}
        >
            <div className="flex justify-center pt-3 pb-3 px-6">
                <nav
                    style={{
                        background: isDark 
                            ? (scrolled ? "rgba(20,20,22,0.85)" : "rgba(28,28,30,1)") 
                            : (scrolled ? "rgba(245,245,247,0.85)" : "rgba(255,255,255,1)"),
                        borderRadius: "999px",
                        padding: "10px 24px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        maxWidth: "1000px",
                        overflow: "visible",
                        position: "relative",
                        transition: "all 0.4s ease",
                        boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.05)",
                        border: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.05)"
                    }}
                >
                    <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ 
                            color: isDark ? "#ffffff" : "#000000", 
                            fontFamily: "serif", 
                            fontSize: "18px", 
                            fontWeight: "700", 
                            letterSpacing: "0.1em" 
                        }}>
                            HYNOX
                        </span>
                        <div style={{ display: "flex", gap: "4px" }}>
                            {dots.map((dot, i) => (
                                <span key={i} style={{ width: "6px", height: "6px", borderRadius: "50%", background: dot.color }} />
                            ))}
                        </div>
                    </Link>

                    <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                        <ul style={{ display: "flex", alignItems: "center", gap: "24px", listStyle: "none", margin: 0, padding: 0 }}>
                            <li>
                                <Link href="/" style={{ 
                                    color: isDark ? "white" : "#333", 
                                    textDecoration: "none", 
                                    fontSize: "14px", 
                                    fontWeight: "500" 
                                }}>Home</Link>
                            </li>

                            <li
                                style={{ position: "relative", cursor: "pointer" }}
                                onMouseEnter={() => setActiveDropdown('services')}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <span style={{ 
                                    color: isDark ? "white" : "#333", 
                                    fontSize: "14px", 
                                    fontWeight: "500",
                                    display: "flex", 
                                    alignItems: "center", 
                                    gap: "6px", 
                                    padding: "8px 0" 
                                }}>
                                    Services
                                    <svg width="9" height="6" viewBox="0 0 10 6" fill="none" style={{ 
                                        transform: activeDropdown === 'services' ? 'rotate(180deg)' : 'none', 
                                        transition: '0.3s',
                                        stroke: isDark ? "white" : "#333"
                                    }}>
                                        <path d="M1 1L5 5L9 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>

                                <div style={dropdownContainerStyle(activeDropdown === 'services')}>
                                    <div style={menuBoxStyle}>
                                        <Link href="/web" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>Web Development</Link>
                                        <Link href="/app" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>App Development</Link>
                                        <Link href="/shopify" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>Shopify Development</Link>
                                        <Link href="/app" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>Custom Development</Link>
                                    </div>
                                </div>
                            </li>

                            <li>
                                <Link href="/works" style={{ 
                                    color: isDark ? "white" : "#333", 
                                    textDecoration: "none", 
                                    fontSize: "14px",
                                    fontWeight: "500"
                                }}>Works</Link>
                            </li>

                            <li
                                style={{ position: "relative", cursor: "pointer" }}
                                onMouseEnter={() => setActiveDropdown('company')}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <span style={{ 
                                    color: isDark ? "white" : "#333", 
                                    fontSize: "14px", 
                                    fontWeight: "500",
                                    display: "flex", 
                                    alignItems: "center", 
                                    gap: "6px", 
                                    padding: "8px 0" 
                                }}>
                                    Company
                                    <svg width="9" height="6" viewBox="0 0 10 6" fill="none" style={{ 
                                        transform: activeDropdown === 'company' ? 'rotate(180deg)' : 'none', 
                                        transition: '0.3s',
                                        stroke: isDark ? "white" : "#333"
                                    }}>
                                        <path d="M1 1L5 5L9 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>

                                <div style={dropdownContainerStyle(activeDropdown === 'company')}>
                                    <div style={menuBoxStyle}>
                                        <Link href="/about" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>About Us</Link>
                                        <Link href="/contact" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>Contact</Link>
                                        <Link href="/career" className={`block px-4 py-2 rounded-lg text-sm no-underline transition-all font-sans ${isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'}`}>Careers</Link>
                                    </div>
                                </div>
                            </li>
                        </ul>

                        <button 
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-all duration-300 ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/5 text-black hover:bg-black/10'}`}
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
}
