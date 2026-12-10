"use client";

import React, { useState } from "react";
import { 
  ChevronRight, 
  X, 
  Plus, 
  HelpCircle,
  Sparkles,
  ShieldCheck,
  MapPin,
  Zap,
  Award,
  MessageCircle,
  Calendar,
  CheckCircle2,
  PhoneCall
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

interface FAQItem {
  question: string;
  answer: string;
  highlight?: string;
}

interface FAQCategory {
  id: string;
  category: string;
  subtitle: string;
  icon: any;
  colorName: string;
  // Category-specific color tokens
  primaryColor: string;       // HEX or tailwind text
  gradientAccent: string;     // Tailwind gradient for active bar
  activeTabBg: string;        // Active category background
  activeBorder: string;       // Active category border
  activeShadow: string;       // Soft colored shadow
  tabBacking: string;         // Offset pastel backing tab
  iconBg: string;             // Inactive icon bg
  iconColor: string;          // Inactive icon text
  activeIconBg: string;       // Active icon bg
  badgeBg: string;            // Question badge bg & border
  badgeText: string;          // Question badge text
  highlightBg: string;        // Key takeaway pill bg
  dotColor: string;           // Pagination dot color
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "general",
    category: "General Questions",
    subtitle: "Academy & Coaching Standards",
    icon: Sparkles,
    colorName: "blue",
    primaryColor: "#00a6ff",
    gradientAccent: "from-blue-600 via-indigo-600 to-cyan-500",
    activeTabBg: "bg-white",
    activeBorder: "border-blue-500",
    activeShadow: "shadow-blue-500/20",
    tabBacking: "bg-[#d8f3ff]",
    iconBg: "bg-blue-50 text-blue-600",
    iconColor: "text-blue-600",
    activeIconBg: "bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-blue-500/30",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    badgeText: "text-blue-700",
    highlightBg: "bg-blue-50/80 border-blue-200/80 text-blue-900",
    dotColor: "bg-blue-600",
    items: [
      {
        question: "What is the right age to start inline skating?",
        answer:
          "We welcome kids as young as 4 years old, teenagers, and adult learners! Children develop balance, agility, and muscular coordination rapidly, while adults enjoy low-impact cardiovascular fitness and scenic park connector cruising.",
        highlight: "Kids from age 4, teens & adults welcome",
      },
      {
        question: "What makes DreamSkates Academy different from other schools?",
        answer:
          "Established in Singapore in 2024 (UEN: 53497280B), DreamSkates combines certified NROC & SRF coaching standards with a structured 3-level progression, small group ratios, and competitive pathways to the Singapore Rollersports Championships (SRSC).",
        highlight: "NROC & SRF Certified with SRSC Racing Pathways",
      },
      {
        question: "How quickly can a beginner learn to skate independently?",
        answer:
          "Most learners achieve stable forward balance, stride control, and safe heel braking within 3 to 5 sessions through our step-by-step methodology, where safety is our top priority.",
        highlight: "Independent glides in 3 to 5 sessions",
      },
      {
        question: "Are classes suitable for adults with zero sports background?",
        answer:
          "Yes! We have dedicated adult-only beginner and intermediate lessons where working adults learn at their own pace in a supportive, pressure-free environment.",
        highlight: "Dedicated Adult Lessons",
      },
    ],
  },
  {
    id: "safety",
    category: "Safety & Gear Protocol",
    subtitle: "Safety Is Our Top Priority",
    icon: ShieldCheck,
    colorName: "coral",
    primaryColor: "#ff5b79",
    gradientAccent: "from-rose-500 via-pink-500 to-orange-400",
    activeTabBg: "bg-white",
    activeBorder: "border-[#ff5b79]",
    activeShadow: "shadow-rose-500/20",
    tabBacking: "bg-[#ffe2e6]",
    iconBg: "bg-rose-50 text-[#ff5b79]",
    iconColor: "text-[#ff5b79]",
    activeIconBg: "bg-gradient-to-tr from-[#ff5b79] to-pink-500 text-white shadow-rose-500/30",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    badgeText: "text-rose-700",
    highlightBg: "bg-rose-50/80 border-rose-200/80 text-rose-900",
    dotColor: "bg-[#ff5b79]",
    items: [
      {
        question: "Is skating safe for absolute first-timers?",
        answer:
          "Safety is our absolute #1 priority. Every session begins with mandatory protective gear inspection and our signature safe-fall drills. Skaters learn to fall forward safely onto padded knee and wrist guards, completely removing the fear of falling.",
        highlight: "Mandatory Safe-Fall Training from Day 1",
      },
      {
        question: "What protective equipment is required for training?",
        answer:
          "Full protective gear is strictly mandatory: an impact-certified helmet, hard-shell wrist guards, elbow pads, and knee pads. Proper inline skates with working heel brakes are required for levels 1 and 2.",
        highlight: "Helmet, Wrist, Elbow & Knee Pads Mandatory",
      },
      {
        question: "What happens if it rains during an outdoor session?",
        answer:
          "Lessons will continue in our indoor facility. Cancellation/rescheduling due to wet weather is not allowed.",
        highlight: "Lessons rain or shine, cool and sheltered",
      },
      {
        question: "Are all DreamSkates instructors certified?",
        answer:
          "Yes. Every instructor is certified/trained by National Registry of Coaches (NROC) and Singapore Rollersports Federation (SRF), and trained in Standard First Aid + CPR & AED.",
        highlight: "NROC & SRF Certified with CPR / First Aid",
      },
    ],
  },
  {
    id: "locations",
    category: "Locations & Schedule",
    subtitle: "Jurong Lake Gardens Skatepark",
    icon: MapPin,
    colorName: "emerald",
    primaryColor: "#10b981",
    gradientAccent: "from-emerald-500 via-teal-500 to-cyan-500",
    activeTabBg: "bg-white",
    activeBorder: "border-emerald-500",
    activeShadow: "shadow-emerald-500/20",
    tabBacking: "bg-[#d1fae5]",
    iconBg: "bg-emerald-50 text-emerald-600",
    iconColor: "text-emerald-600",
    activeIconBg: "bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-emerald-500/30",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    badgeText: "text-emerald-800",
    highlightBg: "bg-emerald-50/80 border-emerald-200/80 text-emerald-900",
    dotColor: "bg-emerald-600",
    items: [
      {
        question: "Where are training sessions held across Singapore?",
        answer:
          "All our training sessions are held at our dedicated indoor facility at Jurong Lake Gardens, with wide and smooth park connector paths and Singapore's largest outdoor skatepark at our doorstep.",
        highlight: "Jurong Lake Gardens Flagship Grounds",
      },
      {
        question: "Are weekend and weekday evening slots available?",
        answer:
          "Yes! We offer Saturday and Sunday morning lessons (popular with families), as well as weekday late-afternoon and evening slots for both kids and working adults.",
        highlight: "Weekend Mornings & Weekday Evenings",
      },
      {
        question: "Can students reschedule if their schedule changes?",
        answer:
          "Students can reschedule to our next available group class time slot via WhatsApp, where our team can advise. Do note that requests must be made AT LEAST 24 HOURS IN ADVANCE as students and coaches are arranged in advance. Coaches' time is reserved for the class, so advance notice is required, or a $25 late cancellation fee applies.",
        highlight: "24-Hour Advance WhatsApp Rescheduling",
      },
      {
        question: "What is the coach-to-student ratio per session?",
        answer:
          "1 coach to 5 students for skaters of all levels - ensuring close supervision for safety and personalised feedback every session.",
        highlight: "Low 1:5 Coach Ratio",
      },
    ],
  },
  {
    id: "trials",
    category: "Trials & Equipment",
    subtitle: "First Session Essentials",
    icon: Zap,
    colorName: "amber",
    primaryColor: "#f59e0b",
    gradientAccent: "from-amber-500 via-orange-500 to-red-500",
    activeTabBg: "bg-white",
    activeBorder: "border-amber-500",
    activeShadow: "shadow-amber-500/20",
    tabBacking: "bg-[#fef3c7]",
    iconBg: "bg-amber-50 text-amber-600",
    iconColor: "text-amber-600",
    activeIconBg: "bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-amber-500/30",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    badgeText: "text-amber-800",
    highlightBg: "bg-amber-50/80 border-amber-200/80 text-amber-900",
    dotColor: "bg-amber-500",
    items: [
      {
        question: "Do we need our own skates and gear for the first trial session?",
        answer:
          "If you own skates and pads, please bring them along! If you don't own equipment yet, let our team know when booking your trial and we will fit you with protective gear and skates at no additional cost. Included in the trial lesson fee.",
        highlight: "Free Rental Skates & Gear Included",
      },
      {
        question: "What should students wear to training?",
        answer:
          "Comfortable athletic sportswear (breathable t-shirt and shorts/track pants) along with tall athletic socks that reach above the skate collar to prevent blistering.",
        highlight: "Sportswear & Tall Athletic Socks",
      },
      {
        question: "How do I book a trial session?",
        answer:
          "You can book directly using the 'Book Trial' button on this site ($40 for 1 hour, free rental skates and gear provided) or message our coaching coordinator on WhatsApp (+65 8854 9745).",
        highlight: "Direct online booking or WhatsApp (+65 8854 9745)",
      },
      {
        question: "What is covered in the first trial session?",
        answer:
          "The trial covers safety gear fitting, stance & balance assessment, safe falling technique, first stride glides, and an instructor evaluation of your current skill level.",
        highlight: "Comprehensive Balance & Stride Evaluation",
      },
    ],
  },
  {
    id: "pricing",
    category: "Certificates & Packages",
    subtitle: "Recognition & Pathways",
    icon: Award,
    colorName: "purple",
    primaryColor: "#8b5cf6",
    gradientAccent: "from-purple-600 via-fuchsia-600 to-indigo-600",
    activeTabBg: "bg-white",
    activeBorder: "border-purple-500",
    activeShadow: "shadow-purple-500/20",
    tabBacking: "bg-[#ede9fe]",
    iconBg: "bg-purple-50 text-purple-600",
    iconColor: "text-purple-600",
    activeIconBg: "bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-purple-500/30",
    badgeBg: "bg-purple-50 text-purple-800 border-purple-200",
    badgeText: "text-purple-800",
    highlightBg: "bg-purple-50/80 border-purple-200/80 text-purple-900",
    dotColor: "bg-purple-600",
    items: [
      {
        question: "Are certificates awarded upon completing curriculum levels?",
        answer:
          "Yes! Skaters who successfully complete each of our 3 progressive levels receive official DreamSkates achievement certificates and skill badges recognized in Singapore rollersports.",
        highlight: "Official Level Achievement Certificates",
      },
      {
        question: "Do you offer sibling discounts or multi-term packages?",
        answer:
          "Yes, we provide package discounts for sibling enrollments as well as multi-term course packages. Reach out to our team for current package pricing details.",
        highlight: "Sibling & Multi-Term Packages Available",
      },
      {
        question: "What is the cancellation or rollover policy?",
        answer:
          "Unused sessions due to medical reasons or pre-notified travel can be rolled over or made up in future lessons with flexible validity periods.",
        highlight: "Flexible Medical & Travel Rollovers",
      },
      {
        question: "What competitive pathways exist for aspiring athletes?",
        answer:
          "High-potential students are invited to join our specialized competition squad training for the Singapore National Rollersports Championships (SRSC) and international circuits.",
        highlight: "SRSC Championship Training Squad",
      },
    ],
  },
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openDemoModal } = useDemoModal();

  const handleCategoryChange = (index: number) => {
    setActiveCategory(index);
    setOpenIndex(0); // Automatically expand the first question
  };

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const activeCatData = faqCategories[activeCategory];
  const currentItems = activeCatData.items;

  return (
    <section 
      id="faq" 
      className="relative py-16 md:py-24 bg-white font-sans overflow-hidden border-b border-slate-100"
    >
      {/* =========================================================================
          BACKGROUND COLORFUL AURORA MESH & FLOATING PASTEL ORBS
          (Matching the soft pastel aesthetic in user reference)
          ========================================================================= */}
      
      {/* Soft Tech Dot Grid */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none -z-0"
        style={{ 
          backgroundImage: 'radial-gradient(#2563eb 1.5px, transparent 1.5px)', 
          backgroundSize: '32px 32px' 
        }} 
      />

      {/* Colorful Ambient Blooms */}
      {/* 1. Left Soft Coral/Rose Glow */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-gradient-to-tr from-rose-400/15 to-pink-300/10 rounded-full blur-3xl pointer-events-none -z-0" />
      {/* 2. Right Soft Cyan/Sky Glow */}
      <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] bg-gradient-to-bl from-cyan-400/20 via-sky-300/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />
      {/* 3. Center Lavender/Purple Glow */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[32rem] h-72 bg-gradient-to-b from-purple-400/10 via-indigo-300/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Floating Pastel Decorative Elements (as in reference UI) */}
      <div className="absolute top-20 left-8 md:left-24 w-3.5 h-3.5 rounded-full bg-[#ff5b79]/60 blur-[0.5px] pointer-events-none animate-pulse" />
      <div className="absolute top-36 left-1/4 w-2 h-2 rounded-full bg-cyan-400/70 pointer-events-none" />
      <div className="absolute top-16 right-1/3 w-3 h-3 rounded-full bg-purple-400/50 pointer-events-none" />
      <div className="absolute top-32 right-12 md:right-28 w-4 h-4 rounded-full bg-amber-400/60 pointer-events-none animate-pulse" />
      <div className="absolute bottom-28 left-16 w-3 h-3 rounded-full bg-emerald-400/50 pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-2.5 h-2.5 rounded-full bg-blue-500/50 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* =========================================================================
            SECTION HEADER
            (Signature brand heading matching WhyChooseUs, Gallery, and Reviews)
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[10px] md:text-xs mb-2.5 block">
            Got Questions? We Have Answers
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <div className="w-16 md:w-20 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-3.5 rounded-full" />
          <p className="text-slate-500 text-xs sm:text-sm md:text-base font-medium max-w-xl mx-auto mt-4 leading-relaxed">
            Everything you need to know about certified NROC &amp; SRF coaching, safety protocols, gear requirements, and trial sessions ($40 / 1 hr).
          </p>
        </div>

        {/* =========================================================================
            MAIN FAQ SECTION CONTAINER
            (Large soft frosted rounded card inspired by user reference)
            ========================================================================= */}
        <div className="relative bg-white/95 backdrop-blur-xl rounded-[2.5rem] border border-slate-200/90 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.08)] p-5 sm:p-8 lg:p-11">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            
            {/* ---------------------------------------------------------------------
                LEFT COLUMN: VIBRANT CATEGORY SELECTION TABS
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              
              <div className="space-y-3">
                {faqCategories.map((cat, idx) => {
                  const isActive = activeCategory === idx;
                  const IconComp = cat.icon;

                  return (
                    <div key={cat.id} className="relative group">
                      
                      {/* Offset Pastel Tab Backing (Matching reference card styling) */}
                      <div 
                        className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                          isActive 
                            ? `${cat.tabBacking} translate-x-1.5 translate-y-1.5 opacity-100` 
                            : 'bg-transparent translate-x-0 translate-y-0 opacity-0 group-hover:opacity-60 group-hover:bg-slate-100 group-hover:translate-x-1 group-hover:translate-y-1'
                        }`} 
                      />

                      {/* Main Category Pill Button */}
                      <button
                        onClick={() => handleCategoryChange(idx)}
                        className={`relative w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border ${
                          isActive
                            ? `bg-white ${cat.activeBorder} border-2 shadow-lg ${cat.activeShadow}`
                            : "bg-white hover:bg-slate-50/90 text-slate-700 border-slate-200/80 hover:border-slate-300 shadow-2xs"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          
                          {/* Colorful Round Icon Badge */}
                          <div 
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isActive
                                ? `${cat.activeIconBg} scale-105`
                                : `${cat.iconBg} group-hover:scale-105`
                            }`}
                          >
                            <IconComp className="w-5 h-5" />
                          </div>

                          {/* Title, Subtitle & Count Pill */}
                          <div className="min-w-0 pr-1">
                            <div className="flex items-center gap-2">
                              <h4 
                                className={`text-xs sm:text-sm font-extrabold tracking-tight leading-snug ${
                                  isActive ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"
                                }`}
                              >
                                {cat.category}
                              </h4>
                            </div>
                            <span 
                              className={`text-[11px] font-bold uppercase tracking-wider block mt-0.5 truncate ${
                                isActive ? cat.badgeText : "text-slate-400 group-hover:text-slate-500"
                              }`}
                            >
                              {cat.subtitle}
                            </span>
                          </div>

                        </div>

                        {/* Right Forward Chevron Pill */}
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive 
                              ? "bg-slate-100 text-slate-900 translate-x-0.5" 
                              : "text-slate-400 group-hover:text-slate-700 group-hover:bg-slate-100"
                          }`}
                        >
                          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      </button>

                    </div>
                  );
                })}
              </div>

              {/* Slider Pagination Dots (matching user reference UI) */}
              <div className="pt-2 hidden lg:flex items-center justify-center gap-2">
                {faqCategories.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => handleCategoryChange(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeCategory === i 
                        ? `w-7 ${cat.dotColor}` 
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Jump to ${cat.category}`}
                  />
                ))}
              </div>

            </div>

            {/* ---------------------------------------------------------------------
                RIGHT COLUMN: INTERACTIVE ACCORDION WITH RICH COLOR ACCENTS
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-7 space-y-3.5">
              
              {currentItems.map((item, idx) => {
                const isOpen = openIndex === idx;

                if (isOpen) {
                  // Expanded State: Elevated Card with Category Color Gradient Top Accent & 'X' Close Button
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 p-5 sm:p-6 transition-all duration-300 relative overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200"
                    >
                      {/* Top Gradient Accent Line matching active category */}
                      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${activeCatData.gradientAccent}`} />

                      <div className="flex items-start justify-between gap-4 pt-1">
                        <div className="space-y-1.5">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${activeCatData.badgeBg}`}>
                            Question 0{idx + 1}
                          </span>
                          <h4 className="text-sm sm:text-base md:text-[17px] font-extrabold text-slate-900 leading-snug">
                            {item.question}
                          </h4>
                        </div>

                        {/* Close 'X' Button (matches reference UI) */}
                        <button
                          onClick={() => toggleQuestion(idx)}
                          className="shrink-0 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer mt-1 active:scale-95 shadow-2xs"
                          aria-label="Collapse answer"
                        >
                          <X className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      </div>

                      {/* Answer Body */}
                      <div className="pt-4 mt-3.5 border-t border-slate-100 space-y-3">
                        <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed font-normal">
                          {item.answer}
                        </p>

                        {/* Colorful Key Highlight Pill */}
                        {item.highlight && (
                          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${activeCatData.highlightBg}`}>
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-current" />
                            <span>{item.highlight}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                // Collapsed State: Interactive Rounded Pill with Number Badge & '+' Button
                return (
                  <div
                    key={idx}
                    onClick={() => toggleQuestion(idx)}
                    className="bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl p-4 sm:p-4.5 flex items-center justify-between transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 pr-3">
                      {/* Pastel Number Badge */}
                      <span className={`w-7 h-7 rounded-lg ${activeCatData.tabBacking} text-slate-700 group-hover:scale-105 flex items-center justify-center text-[11px] font-black shrink-0 transition-transform`}>
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm md:text-[15px] font-extrabold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug">
                        {item.question}
                      </span>
                    </div>

                    {/* '+' Expand Button */}
                    <button
                      className="shrink-0 w-8 h-8 rounded-full bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center text-slate-500 group-hover:text-blue-600 transition-colors cursor-pointer"
                      aria-label="Expand answer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                );
              })}

            </div>

          </div>

          {/* =========================================================================
              BOTTOM COLORFUL QUICK-CONTACT STRIP (WhatsApp & Free Trial CTA)
              ========================================================================= */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/25 shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-black text-slate-900">
                  Still have questions about our skating programs?
                </h5>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Our friendly coaching coordinators are happy to assist you daily from 9am to 8pm.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0 w-full sm:w-auto">
              {/* WhatsApp Quick Chat Button */}
              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs py-2.5 px-4 rounded-xl shadow-md shadow-emerald-500/25 active:scale-95 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Us</span>
              </a>

              {/* Book Trial Button */}
              <button
                onClick={openDemoModal}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-2.5 px-4 rounded-xl shadow-md shadow-blue-600/30 active:scale-95 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Trial ($40)</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}