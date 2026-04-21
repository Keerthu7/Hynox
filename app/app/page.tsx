import Header from "@/components/header";
import Footer from "@/components/Footer";
import AppHero from "@/components/app/AppHero";
import AppAboutFlow from "@/components/app/AppAboutFlow";
import AppDevelopment from "@/components/app/AppDevelopment";
import AppApproach from "@/components/app/AppApproach";
import TechStack from "@/components/web/TechStack";
import CtaSection from "@/components/CtaSection";
import YellowBoxSection from "@/components/about/yellowbox";

export default function Home() {
  return (
    <main>
      <Header />
      <AppHero />
      <AppApproach />
      <AppAboutFlow />
      <YellowBoxSection />
      <AppDevelopment />
      <TechStack />
      <CtaSection />
      <Footer />
    </main>
  );
}
