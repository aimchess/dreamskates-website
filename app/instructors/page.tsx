import type { Metadata } from "next";
import InstructorsView from "@/components/instructors-view";

export const metadata: Metadata = {
  title: "Certified Instructors & Coaches | DreamSkates Academy Singapore",
  description: "Meet our certified ICP inline skating instructors and coaches in Singapore. Founded by Vivien Siow, offering professional progressive coaching for all ages.",
};

export default function InstructorsPage() {
  return <InstructorsView />;
}
