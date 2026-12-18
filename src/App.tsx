import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { TruckComparisonSection } from './components/TruckComparisonSection';
import { CoverageReviewsSection } from './components/CoverageReviewsSection';
import { SurvivalVideoSection } from './components/SurvivalVideoSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';

export default function App() {
  return (
    <div className="min-h-screen page-mobile-pad bg-[var(--fog)] text-[var(--graphite)]">
      <TopBar />
      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <PricingSection />
        <TruckComparisonSection />
        <CoverageReviewsSection />
        <SurvivalVideoSection />
        <FaqSection />
        <FinalCtaFooter />
      </main>
    </div>
  );
}
