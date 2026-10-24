import AboutBanner from "@/components/ui/AboutBanner";
import InaugurationSection from "@/components/inaug";
import MissionVisionSection from "@/components/mission-vision";
import FounderSection from "@/components/founder-section";
import CoachCarousel from "@/components/coach-carousel";
import TestimonialsSection from "@/components/testimonials-section";
import DemoBookingCTA from "@/components/demo-booking-cta";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pb-14">
      <AboutBanner />
      <InaugurationSection />
      <MissionVisionSection/>
      <FounderSection />
      <CoachCarousel />
      <TestimonialsSection />
      <DemoBookingCTA />
    </div>
  );
}
