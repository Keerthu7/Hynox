import Header from "@/components/header";
import AboutHero from "@/components/about/AboutHero";
import AboutStatement from "@/components/about/AboutStatement";
import WhatWeBuild from "@/components/about/WhatWeBuild";
import TheHynoxCollective from "@/components/about/TheHynoxCollective";
import VoicesOfOurClients from "@/components/about/VoicesOfOurClients";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen font-sans selection:bg-white/10 selection:text-white">
      <Header />
      <main>
        <AboutHero />
        <AboutStatement />
        <WhatWeBuild />
        <TheHynoxCollective />
        <VoicesOfOurClients />
        <Footer />
      </main>
    </div>
  );
}
