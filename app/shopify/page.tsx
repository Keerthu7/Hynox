import Header from "@/components/header";
import Footer from "@/components/Footer";
import ShopifyHero from "@/components/shopify/shopifyHero";
import ShopifyApproach from "@/components/shopify/shopifyApproach";
import ComparisonTable from "@/components/shopify/ComparisonTable";
import ShopifyServices from "@/components/shopify/ShopifyServices";
import SubscriptionSection from "@/components/shopify/SubscriptionSection";
import CtaSection from "@/components/CtaSection";


export default function Home() {
  return (
    <main>
      <Header />
      <ShopifyHero />
      <ShopifyApproach />
      <ComparisonTable />
      <SubscriptionSection />
      <ShopifyServices />
      <CtaSection />
      <Footer />
    </main>
  );
}
