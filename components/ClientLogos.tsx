"use client";

import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const clients = [
  { name: "TEEREX", type: "text" },
  { name: "SS", type: "initials" },
  { name: "Team3 Associates", type: "text-bold" },
  { name: "JP Aluminium", type: "icon-text" },
  { name: "RB", type: "initials-bg" },
];

export default function ClientLogos() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Duplicate the list for seamless loop
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section className={`pt-16 pb-8 overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#0a0a0a]" : "bg-white"}`}>
      <div className="relative flex max-w-[100vw]">
        {/* Gradient Mask for sides */}
        <div className={`absolute inset-y-0 left-0 w-20 z-10 pointer-events-none transition-colors duration-500 ${isDark ? "bg-gradient-to-r from-[#0a0a0a] to-transparent" : "bg-gradient-to-r from-white to-transparent"}`} />
        <div className={`absolute inset-y-0 right-0 w-20 z-10 pointer-events-none transition-colors duration-500 ${isDark ? "bg-gradient-to-l from-[#0a0a0a] to-transparent" : "bg-gradient-to-l from-white to-transparent"}`} />

        <motion.div
          animate={{
            x: ["0%", "-33.33%"],
          }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex items-center gap-16 md:gap-24 whitespace-nowrap px-8"
        >
          {duplicatedClients.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className={`flex items-center space-x-2 opacity-50 hover:opacity-100 transition-opacity duration-300 ${isDark ? "text-white" : "text-[#0f172a]"}`}
            >
              {client.type === "text" && (
                <span className="text-xl font-black tracking-tighter">{client.name}</span>
              )}
              {client.type === "initials" && (
                <div className={`w-10 h-10 border-2 flex items-center justify-center font-bold rotate-12 ${isDark ? "border-white" : "border-black"}`}>
                  {client.name}
                </div>
              )}
              {client.type === "text-bold" && (
                <div className="flex items-center space-x-1">
                  <span className="text-2xl font-black italic">T3</span>
                  <div className="flex flex-col -space-y-1">
                    <span className="text-sm font-bold leading-none">Team3</span>
                    <span className="text-[10px] opacity-70 leading-none">Associates</span>
                  </div>
                </div>
              )}
              {client.type === "icon-text" && (
                <div className="flex items-center space-x-1">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 21h18M5 21V7l8-4v18M13 21V11l5 3v7" />
                    </svg>
                  </div>
                  <div className="flex flex-col -space-y-1">
                    <span className="text-xs font-black leading-none">JP ALUMINIUM</span>
                    <span className="text-[8px] opacity-70 leading-none text-red-500">GLAZING & ACP</span>
                  </div>
                </div>
              )}
              {client.type === "initials-bg" && (
                <div className={`w-10 h-10 border-2 rounded-full flex items-center justify-center font-bold ${isDark ? "border-white" : "border-black"}`}>
                   <span className="italic">{client.name}</span>
                 </div>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
