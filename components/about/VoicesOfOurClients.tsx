"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "../ThemeProvider";

export default function VoicesOfOurClients() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const reviews = [
    {
      id: 1,
      text: "They don't just build projects — they build long-term partnerships. Their technical support and structured systems have significantly improved our efficiency.",
      author: "Director",
      company: "Institutional Client",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop"
    },
    {
      id: 2,
      text: "They don't just build projects — they build long-term partnerships. Their technical support and structured systems have significantly improved our efficiency.",
      author: "Director",
      company: "Institutional Client",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80&auto=format&fit=crop"
    },
    {
      id: 3,
      text: "They don't just build projects — they build long-term partnerships. Their technical support and structured systems have significantly improved our efficiency.",
      author: "Director",
      company: "Institutional Client",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80&auto=format&fit=crop"
    }
  ];

  return (
    <section className="w-full pt-16 pb-32 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col gap-16 items-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <h2 className={`text-4xl md:text-5xl lg:text-[4rem] font-serif leading-[1.1] tracking-tight ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}>
            Voices of Our Clients
          </h2>
        </motion.div>

        {/* Review Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className={`p-8 flex flex-col gap-6 rounded-[20px] border transition-all duration-300 ${isDark ? "bg-[#1C1C1E] border-white/5" : "bg-white border-black/5 shadow-sm"}`}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#D4AF37] text-[16px] leading-none">★</span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-[13px] text-zinc-400 font-sans leading-[1.8] flex-grow">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author Info */}
              <div className={`flex items-center gap-3 mt-4 pt-4 border-t ${isDark ? "border-white/5" : "border-black/5"}`}>
                <div className="w-10 h-10 rounded-full overflow-hidden relative shrink-0">
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <p className={`text-[13px] font-sans font-semibold leading-tight ${isDark ? "text-[#e5e5e5]" : "text-[#0f172a]"}`}>
                    {review.author}
                  </p>
                  <p className={`text-[11px] font-sans mt-0.5 ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                    {review.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
