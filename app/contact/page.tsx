import { Metadata } from "next";
import DemoBookingCTA from "@/components/demo-booking-cta";
import FaqSection from "@/components/stats-section";
import ContactBanner from "@/components/ui/ContactBanner";
import ContactSection from "@/components/ui/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us & Book Free Trial | DreamSkates Academy Singapore",
  description:
    "Connect with Singapore's premier inline skating academy. Inquire about our certified 4-stage progression, book a trial class, or visit our training hubs at East Coast Park, Bishan, Clementi, and Jurong Lake Gardens.",
  openGraph: {
    title: "Contact DreamSkates Academy Singapore",
    description:
      "Join Singapore's premier inline skating school. WhatsApp hotline +65 8425 8329. Free rental skates and protective gear provided.",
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
