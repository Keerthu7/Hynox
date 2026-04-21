"use client";

import Image from "next/image";

import { motion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  imagePath: string;
}

export default function TheHynoxCollective() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const baseMembers = [
    { name: "Akash G,", role: "Architect", imagePath: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop" },
    { name: "Lina S,", role: "Dev Lead", imagePath: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&auto=format&fit=crop" },
    { name: "Arjun K,", role: "Founder", imagePath: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&auto=format&fit=crop" },
    { name: "Ajith K,", role: "Founder", imagePath: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80&auto=format&fit=crop" },
    { name: "David M,", role: "Engineer", imagePath: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80&auto=format&fit=crop" },
    { name: "Sarah L,", role: "Designer", imagePath: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80&auto=format&fit=crop" },
    { name: "Raj P,", role: "Product Manager", imagePath: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80&auto=format&fit=crop" },
    { name: "Ali R,", role: "Backend Dev", imagePath: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80&auto=format&fit=crop" },
  ];

  // Repeat to make 14 members
  const teamMembers: TeamMember[] = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    name: baseMembers[i % baseMembers.length].name,
    role: baseMembers[i % baseMembers.length].role,
    imagePath: baseMembers[i % baseMembers.length].imagePath,
  }));

  return (
    <section className="w-full pb-24 overflow-hidden relative">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 pt-16 flex flex-col items-center">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl lg:text-[4.5rem] font-serif tracking-tight ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}>
            The Hynox Collective
          </h2>
        </motion.div>

        {/* Members Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.05 }
            }
          }}
          className="flex justify-center flex-wrap gap-4 w-full"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              className={`w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] md:w-[calc(25%-12px)] flex flex-col rounded-xl overflow-hidden border shadow-md hover:border-white/20 transition-all duration-300 ${isDark ? "bg-[#1A1A1E] border-white/5" : "bg-white border-black/5"}`}
            >
              <div className={`w-full aspect-square relative ${isDark ? "bg-[#2A2A2C]" : "bg-[#f5f5f5]"}`}>
                <Image
                  src={member.imagePath}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className={`p-4 flex flex-col transition-colors duration-500 ${isDark ? "bg-[#1A1A1E]" : "bg-white"}`}>
                <h4 className={`font-bold font-sans text-[15px] ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}>{member.name}</h4>
                <p className={`${isDark ? "text-zinc-400" : "text-gray-500"} font-sans text-[12px]`}>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Join Us Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <button className="bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#111] font-semibold font-sans px-8 py-2.5 rounded-md transition-colors duration-300">
            Join Us
          </button>
        </motion.div>

      </div>
    </section>
  );
}
