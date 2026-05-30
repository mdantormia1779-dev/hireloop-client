import StatsSection from "@/Components/StatsSection/StatsSection";
import Role from './../Components/Role/Role';
import Feature from "@/Components/Feature/Feature";
import PricingSection from "@/Components/PricingSection/PricingSection";
import HeroSection from "@/Components/HeroSection/HeroSection";

export default function Home() {
  return <div>
    <StatsSection></StatsSection>
    <Role></Role>
    <Feature></Feature>
    <PricingSection></PricingSection>
    <HeroSection></HeroSection>
  </div>;
}
