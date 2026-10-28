import { Metadata } from "next";
import DemoBookingCTA from "@/components/demo-booking-cta";
import FaqSection from "@/components/stats-section";
import ContactBanner from "@/components/ui/ContactBanner";
import ContactSection from "@/components/ui/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us & Book 1-Hour Trial | DreamSkates Academy Singapore",
  description:
    "Connect with Singapore's premier inline skating academy. Inquire about our NROC certified coaching, book a 1-hour trial class ($40), or visit our training hub at Jurong Lake Gardens.",
  openGraph: {
    title: "Contact DreamSkates Academy Singapore",
    description:
      "Join Singapore's premier inline skating school. WhatsApp hotline +65 8854 9745. Free rental skates and gear provided.",
    images: ["/7.webp"],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-14 selection:bg-blue-600 selection:text-white">
      <ContactBanner />
      <ContactSection />
      <FaqSection />
      <DemoBookingCTA />
    </div>
  );
}
