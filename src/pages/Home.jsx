
import HeroSlider from "../components/HeroSlider";
import BenefitsSection from "../components/BenefitsSection";
import FeaturedProducts from "../components/FeaturedProducts";
import ServicesSection from "../components/ServicesSection";
import WhyChoose from "../components/WhyChoose";
import StatsSection from "../components/StatsSection";
import Testimonials from "../components/Testimonials";
import Timeline from "../components/Timeline";
import BrandCarousel from "../components/BrandCarousel";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <BenefitsSection />
      <FeaturedProducts />
      <ServicesSection />
      <WhyChoose />
      <StatsSection />
      <Testimonials />
      <Timeline />
      <BrandCarousel />
      <CTASection />
    </>
  );
}
