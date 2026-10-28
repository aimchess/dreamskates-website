import type { Metadata } from "next";
import InstructorsView from "@/components/instructors-view";

export const metadata: Metadata = {
  title: "Certified Coaches & Faculty | DreamSkates Academy Singapore",
  description: "Meet our certified NROC inline skating instructors and coaches in Singapore. Founded by Vivien Siow, offering progressive coaching for kids, teens, and adults.",
};

export default function CoachesPage() {
  return <InstructorsView bannerVariant="coaches" />;
}