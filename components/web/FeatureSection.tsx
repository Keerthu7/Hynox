"use client";

import Image from "next/image";
import { useTheme } from "../ThemeProvider";

export default function FeatureSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <section className={`w-full py-32 flex justify-center transition-colors duration-500 ${isDark ? "bg-[#09090B]" : "bg-[#071012]"}`}>

      {/* Card */}
      <div className="relative max-w-5xl w-full rounded-3xl overflow-hidden -mt-10">

        {/* Gold Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#a9822b] via-[#c39b3d] to-[#8a6b1e] opacity-95"></div>

        {/* Blur Overlay */}
        <div className="absolute inset-0 backdrop-blur-[4px]"></div>

        {/* Decorative Circle */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full opacity-90 blur-[2px]"></div>

        {/* Content */}
        <div className="relative grid md:grid-cols-2 gap-16 items-center px-20 py-32">

          {/* Left Image */}
          <div className="relative flex justify-center md:justify-start -mt-12">

            <Image
              src="/dashboard.png"
              alt="dashboard"
              width={550}
              height={360}
              className="rounded-lg shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            />

            {/* Sales Badge */}
            <div className="absolute -bottom-6 left-0 bg-white text-black px-4 py-3 shadow-xl">
  <p className="text-xl font-bold">180%</p>
  <p className="text-xs text-gray-600">SALES INCREASES</p>
</div>

          </div>

          {/* Right Content */}
          <div className="text-white max-w-lg">

            <p className="text-white/90 leading-relaxed mb-10 text-lg">
              Smart design isn’t just visual — it drives decisions. A well-structured
              interface enhances credibility, improves user flow, and directly
              increases revenue.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 transition px-7 py-3.5 rounded-full text-white font-medium shadow-xl">
              Schedule a Call
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}