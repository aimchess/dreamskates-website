import HeroSection from "@/components/hero-section";
import WhyChooseUsSection from "@/components/why-choose";
import AchievementsSection from "@/components/ui/AchievementsSection";
import TestimonialsSection from "@/components/testimonials-section";
import FaqSection from "@/components/stats-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection />
        <WhyChooseUsSection />
        <AchievementsSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
    </div>
  );
}
