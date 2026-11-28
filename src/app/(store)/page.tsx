import HomeHero from "@/components/home/HomeHero";
import CategorySection from "@/components/home/CategorySection";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoBanners from "@/components/home/PromoBanners";
import BestSellingSection from "@/components/home/BestSellingSection";
import BenefitsSection from "@/components/home/BenefitsSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CategorySection />
      <FlashSaleSection />
      <FeaturedProducts />
      <PromoBanners />
      <BestSellingSection />
      <BenefitsSection />
      <NewsletterSection />
    </>
  );
}