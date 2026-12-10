"use client";

import React from "react";
import { 
  Users, 
  Calendar, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  ArrowRight 
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

interface PricingPlan {
  id: string;
  name: string;
  priceDisplay: string;
  priceNote: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  isTrial: boolean;
  isPopular?: boolean;
  whatsappMessage?: string;
}

const plans: PricingPlan[] = [
  {
    id: "trial",
    name: "Trial",
    priceDisplay: "$40",
    priceNote: "/ Pax / Session",
    description: "Up to 5 kids to 1 coach",
    highlights: [
      "60-minute complete starter assessment",
      "Free rental skates & 6-piece safety gear",
      "Safety is our top priority: balance & fall recovery drills",
      "Instructor evaluation & syllabus placement"
    ],
    ctaLabel: "Book 1-Hour Trial",
    isTrial: true,
    isPopular: true,
  },
  {
    id: "group",
    name: "Group",
    priceDisplay: "FROM $36",
    priceNote: "/ Pax / Session",
    description: "Up to 5 kids to 1 coach",
    highlights: [
      "Structured weekly progressive syllabus",
      "Level 1 to Level 3 curriculum badges",
      "Engaging peer drills & confidence building",
      "NROC certified coach supervision"
    ],
    ctaLabel: "Inquire on WhatsApp",
    isTrial: false,
    whatsappMessage: "Hi DreamSkates! I would like to inquire about Group Lessons ($36/pax/session)."
  },
  {
    id: "private",
    name: "Private",
    priceDisplay: "FROM $45",
    priceNote: "/ Pax / Session",
    description: "1-1 or 1-2. Recommended for individuals and siblings (up to 2 kids).",
    highlights: [
      "Dedicated 1-on-1 or 1-on-2 personalized coaching",
      "Customized progression pacing & deep technique",
      "Ideal for accelerated learning or focused goals",
      "Flexible weekend & weekday slots"
    ],
    ctaLabel: "Inquire on WhatsApp",
    isTrial: false,
    whatsappMessage: "Hi DreamSkates! I would like to inquire about Private Lessons ($45/pax/session)."
  },
  {
    id: "family",
    name: "Family",
    priceDisplay: "FROM $37.50",
    priceNote: "/ Pax / Session",
    description: "Recommended for parent-child groups and parents with more than 2 kids",
    highlights: [
      "Fun active bonding for parents & multiple kids",
      "Customized family pacing & joint drills",
      "Great value for families learning together",
      "Free safety gear loan included"
    ],
    ctaLabel: "Inquire on WhatsApp",
    isTrial: false,
    whatsappMessage: "Hi DreamSkates! I would like to inquire about Family Lessons ($37.50/pax/session)."
  }
];

const PricingSection: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-20 sm:py-24 bg-slate-50 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span>Jurong Lake Gardens • All Equipment Provided</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase italic">
            Lesson Fees <span className="text-blue-600">&amp; Packages</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            Transparent rates with zero hidden charges. Choose from trial assessments, structured group cohorts, or dedicated private coaching.
          </p>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative ${
                plan.isPopular 
                  ? "border-blue-500 ring-2 ring-blue-500/20 shadow-xl" 
                  : "border-slate-200/90 shadow-md"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Recommended
                </div>
              )}

              {/* Card Header & Price */}
              <div className="p-6 sm:p-7 border-b border-slate-100">
                <h3 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 mb-2">
                  {plan.name}
                </h3>
                
                <div className="my-4">
                  <div className="text-2xl sm:text-3xl font-black text-blue-600 uppercase tracking-tight">
                    {plan.priceDisplay}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                    {plan.priceNote}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 min-h-[58px] flex items-center">
                  <p className="text-xs text-slate-700 font-semibold leading-snug">
                    {plan.description}
                  </p>
                </div>
              </div>

              {/* Card Features List */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <ul className="space-y-3 text-xs sm:text-[13px] text-slate-600">
                  {plan.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Card CTA Button */}
                <div className="pt-4 border-t border-slate-100">
                  {plan.isTrial ? (
                    <button
                      onClick={openDemoModal}
                      className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={`https://wa.me/6588549745?text=${encodeURIComponent(plan.whatsappMessage || "Hi DreamSkates!")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 text-center shadow-md border border-slate-700"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/30" />
                      <span>{plan.ctaLabel}</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Trust Note */}
        <div className="mt-12 text-center text-xs text-slate-500 font-medium">
          <p>
            * Payment collection is currently active for <strong>1-Hour Trial Classes ($40)</strong>. For ongoing monthly group, private, or family terms, inquiries and schedule coordination are handled via WhatsApp.
          </p>
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
