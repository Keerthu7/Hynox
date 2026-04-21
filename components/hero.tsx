import Image from "next/image";
import { FaReact, FaNodeJs, FaAws, FaDocker, FaPython, FaFigma } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiMongodb, SiFirebase, SiPostgresql } from "react-icons/si";

export default function Hero() {
    return (
        <div className="relative w-full min-h-[90vh] md:min-h-screen flex items-center pt-[100px] md:pt-[120px] pb-12 overflow-hidden bg-[#fafbfe]">

            {/* Background Accent Gradients (Soft glowing shades filling the screen) */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/60 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 translate-x-[100px] -translate-y-[100px] pointer-events-none" />
            <div className="absolute top-[20%] left-0 w-[600px] h-[600px] bg-indigo-50/70 rounded-full mix-blend-multiply filter blur-[120px] opacity-60 -translate-x-[200px] pointer-events-none" />
            <div className="absolute bottom-0 right-[20%] w-[500px] h-[500px] bg-purple-50/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 translate-y-[100px] pointer-events-none" />

            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">

                {/* Left Column: Text & Buttons */}
                <div className="flex flex-col justify-center order-2 lg:order-1 pt-8 lg:pt-0 pb-12 lg:pb-0 -translate-y-8 lg:-translate-y-12">
                    <h1
                        className="text-[#1a2542] text-[40px] sm:text-[50px] md:text-[56px] lg:text-[68px] font-semibold leading-[1.1] tracking-tight mb-6 drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                        Your Strategic<br />
                        Software Team,<br />
                        Ready When You Are.
                    </h1>

                    <div className="flex items-center mt-2">
                        <button className="w-full sm:w-[200px] px-8 py-4 bg-[#4285F4] text-white rounded-full font-medium text-[16px] hover:bg-[#3367d6] transition-all shadow-[0_8px_20px_rgba(66,133,244,0.3)] hover:shadow-[0_10px_25px_rgba(66,133,244,0.4)] tracking-wide">
                            About Us
                        </button>
                    </div>
                </div>

                {/* Right Column: Floating 3D Image with faded edge - SHIFTED UPWARDS & SCALED TO FILL SPACE */}
                <div
                    className="relative w-full aspect-[4/3] lg:aspect-square lg:h-[700px] flex items-center justify-center order-1 lg:order-2 animate-[float_6s_ease-in-out_infinite] -translate-y-8 lg:-translate-y-12 xl:-translate-y-16"
                    style={{
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 15%)',
                        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 15%)'
                    }}
                >
                    <style>{`
                        @keyframes float {
                            0% { transform: translateY(0px); }
                            50% { transform: translateY(-15px); }
                            100% { transform: translateY(0px); }
                        }
                    `}</style>
                    <div className="relative w-full h-full lg:-translate-x-[1rem] xl:-translate-x-[2rem] scale-110 lg:scale-[1.2] xl:scale-[1.35]">
                        <Image
                            src="/hero-saas.png"
                            alt="Floating SaaS Dashboards"
                            fill
                            className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.07)]"
                            priority
                            unoptimized
                        />
                    </div>
                </div>

            </div>

            {/* Logo Marquee at Bottom */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-white/60 backdrop-blur-md border-t border-gray-100/50 py-4 md:py-6">
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
                    @keyframes marquee__scroll {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-marquee {
                        display: flex;
                        width: max-content;
                        animation: marquee__scroll 40s linear infinite;
                    }
                    .animate-marquee:hover {
                        animation-play-state: paused;
                    }
                `}</style>
                <div className="animate-marquee">
                    {/* First Set */}
                    <div className="flex flex-shrink-0 items-center justify-around gap-10 md:gap-16 pr-10 md:pr-16">
                        <div className="flex items-center gap-3"><FaReact className="text-[32px] md:text-[40px] text-[#61DAFB]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>React</span></div>
                        <div className="flex items-center gap-3"><SiNextdotjs className="text-[32px] md:text-[40px] text-gray-900" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Next.js</span></div>
                        <div className="flex items-center gap-3"><FaNodeJs className="text-[32px] md:text-[40px] text-[#339933]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Node.js</span></div>
                        <div className="flex items-center gap-3"><SiTypescript className="text-[32px] md:text-[40px] text-[#3178C6]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>TypeScript</span></div>
                        <div className="flex items-center gap-3"><SiMongodb className="text-[32px] md:text-[40px] text-[#47A248]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>MongoDB</span></div>
                        <div className="flex items-center gap-3"><FaAws className="text-[32px] md:text-[40px] text-[#232F3E]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>AWS</span></div>
                        <div className="flex items-center gap-3"><FaDocker className="text-[32px] md:text-[40px] text-[#2496ED]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Docker</span></div>
                        <div className="flex items-center gap-3"><SiFirebase className="text-[32px] md:text-[40px] text-[#FFCA28]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Firebase</span></div>
                        <div className="flex items-center gap-3"><FaPython className="text-[32px] md:text-[40px] text-[#3776AB]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Python</span></div>
                        <div className="flex items-center gap-3"><SiPostgresql className="text-[32px] md:text-[40px] text-[#4169E1]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>PostgreSQL</span></div>
                        <div className="flex items-center gap-3"><FaFigma className="text-[32px] md:text-[40px] text-[#F24E1E]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Figma</span></div>
                    </div>
                    {/* Duplicated Set for Infinite Scroll */}
                    <div className="flex flex-shrink-0 items-center justify-around gap-10 md:gap-16 pr-10 md:pr-16">
                        <div className="flex items-center gap-3"><FaReact className="text-[32px] md:text-[40px] text-[#61DAFB]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>React</span></div>
                        <div className="flex items-center gap-3"><SiNextdotjs className="text-[32px] md:text-[40px] text-gray-900" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Next.js</span></div>
                        <div className="flex items-center gap-3"><FaNodeJs className="text-[32px] md:text-[40px] text-[#339933]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Node.js</span></div>
                        <div className="flex items-center gap-3"><SiTypescript className="text-[32px] md:text-[40px] text-[#3178C6]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>TypeScript</span></div>
                        <div className="flex items-center gap-3"><SiMongodb className="text-[32px] md:text-[40px] text-[#47A248]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>MongoDB</span></div>
                        <div className="flex items-center gap-3"><FaAws className="text-[32px] md:text-[40px] text-[#232F3E]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>AWS</span></div>
                        <div className="flex items-center gap-3"><FaDocker className="text-[32px] md:text-[40px] text-[#2496ED]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Docker</span></div>
                        <div className="flex items-center gap-3"><SiFirebase className="text-[32px] md:text-[40px] text-[#FFCA28]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Firebase</span></div>
                        <div className="flex items-center gap-3"><FaPython className="text-[32px] md:text-[40px] text-[#3776AB]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Python</span></div>
                        <div className="flex items-center gap-3"><SiPostgresql className="text-[32px] md:text-[40px] text-[#4169E1]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>PostgreSQL</span></div>
                        <div className="flex items-center gap-3"><FaFigma className="text-[32px] md:text-[40px] text-[#F24E1E]" /><span className="text-[24px] md:text-[28px] text-[#475569]" style={{ fontFamily: "'Nunito', sans-serif" }}>Figma</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
