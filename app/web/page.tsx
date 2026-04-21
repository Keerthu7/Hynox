import Header from "@/components/header";
import WebHero from "@/components/web/WebHero";
import OurApproach from "@/components/web/OurApproach";
import TechStack from "@/components/web/TechStack";
import GrowCTA from "@/components/web/GrowCTA";
import Footer from "@/components/Footer";
import FeatureSection from "@/components/web/FeatureSection";


export default function WebPage() {
  return (
    <div className="min-h-screen font-sans selection:bg-white/10 selection:text-white">
      {/* Header */}
      <Header />

      <main>
        {/* Main Sections */}
        <WebHero />
        <div>
          <OurApproach />
        </div>
        <FeatureSection />
        <TechStack />
        <GrowCTA />
        <Footer />
       
      </main>
    </div>
  );
}
