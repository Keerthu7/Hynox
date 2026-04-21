import LandingHero from "@/components/LandingHero";
import ClientLogos from "@/components/ClientLogos";
import SolutionsSection from "@/components/SolutionsSection";
import OurWorks from "@/components/our-works";
import TrustedBy from "@/components/trusted-by";
import HynoxCampus from "@/components/hynoxcampus";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <LandingHero />
      <ClientLogos />
      <SolutionsSection />
      <OurWorks />
      <TrustedBy />
      <HynoxCampus />
      <CtaSection />
      <Footer />
    </main>
  );
}
