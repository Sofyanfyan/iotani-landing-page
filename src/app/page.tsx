import Navigation from "@/components/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ProductsSection from "@/components/sections/ProductsSection";
import IoTDashboardSection from "@/components/sections/IoTDashboardSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <BenefitsSection />
        <ProductsSection />
        <IoTDashboardSection />
      </main>
      <FooterSection />
    </>
  );
}
