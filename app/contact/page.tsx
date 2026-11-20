import { Metadata } from "next";
import FaqSection from "@/components/stats-section";
import ContactBanner from "@/components/ui/ContactBanner";
import ContactSection from "@/components/ui/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us & Socials | DreamSkates Academy Singapore",
  description:
    "Connect with Singapore's premier inline skating academy. Follow our Instagram and Facebook, reach our WhatsApp hotline +65 8854 9745, or visit our training hub at Jurong Lake Gardens.",
  openGraph: {
    title: "Contact DreamSkates Academy Singapore",
    description:
      "Join Singapore's premier inline skating school. WhatsApp hotline +65 8854 9745. Jurong Lake Gardens.",
    images: ["/7.webp"],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-14 selection:bg-blue-600 selection:text-white">
      <ContactBanner />
      <ContactSection />
      <FaqSection />
    </div>
  );
}
