import AboutBanner from "@/components/ui/AboutBanner";
import InaugurationSection from "@/components/inaug";
import FounderSection from "@/components/founder-section";
import CoachCarousel from "@/components/coach-carousel";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pb-14">
      <AboutBanner />
      <InaugurationSection />
      <FounderSection />
      <CoachCarousel />
    </div>
  );
}
