import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProgramsSection from "@/components/programs-section"
import CoachCarousel from "@/components/coach-carousel"
import DemoBookingCTA from "@/components/demo-booking-cta"
import TestimonialsSection from "@/components/testimonials-section"
import FaqSection from "@/components/stats-section"
import FeaturesSection from "@/components/features-section"
import AchievementsSection from "@/components/ui/AchievementsSection"
import WhyChooseUsSection from "@/components/why-choose"
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <CoachCarousel />
        <WhyChooseUsSection/>
        <AchievementsSection/>
        <TestimonialsSection />
        <FaqSection />
        <DemoBookingCTA />
      </main>
    </div>
  )
}
