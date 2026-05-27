import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import PromoBanner from '@/components/home/PromoBanner';
import ServicesSection from '@/components/home/ServicesSection';
import TrustBar from '@/components/home/TrustBar';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <CategoriesSection />
      <FeaturedSection />
      <PromoBanner />
      <ServicesSection />
      <NewsletterSection />
    </main>
  );
}
