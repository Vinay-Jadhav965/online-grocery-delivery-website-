import HeroBanner from '../components/HeroBanner';
import CategoriesSection from '../components/CategoriesSection';
import FeaturedProductsSection from '../components/FeaturedProductsSection';
import DailyDealsSection from '../components/DailyDealsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import AppDownloadSection from '../components/AppDownloadSection';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      <HeroBanner />
      <CategoriesSection />
      <FeaturedProductsSection />
      <DailyDealsSection />
      <TestimonialsSection />
      <AppDownloadSection />
    </div>
  );
}
