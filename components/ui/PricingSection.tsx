"use client";

import React from "react";
import Link from "next/link";
import { CheckIcon, ClockIcon, UsersIcon, SparklesIcon, CreditCard, ArrowRight, ShieldCheck } from "lucide-react";

interface Course {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  goals: string;
  schedule: string;
  groupSize: string;
  monthlyPrice: string;
  threeMonthPrice: string;
  privateMonthlyPrice: string;
  privateThreeMonthPrice: string;
  benefits: string;
  isPopular?: boolean;
}

const courses: Course[] = [
  {
    id: "trial-1hr",
    title: "1-Hour Trial Lesson",
    subtitle: "First-Timers & Assessment",
    image: "/1.webp",
    goals:
      "Stance and balance assessment, safe falling technique, forward stride gliding, and certified instructor evaluation for Level placement.",
    schedule: "1 Session · 60 minutes (1 Hour)",
    groupSize: "Dedicated instructor ratio",
    monthlyPrice: "S$ 40 / session",
    threeMonthPrice: "S$ 40 (All Gear Included)",
    privateMonthlyPrice: "S$ 90 / 1-on-1 private session",
    privateThreeMonthPrice: "S$ 340 (4 private sessions)",
    benefits: "Free skate & full 6-piece safety pad loan. Instant Stripe confirmation.",
    isPopular: true,
  },
  {
    id: "beginner-foundation",
    title: "Beginner Foundations",
    subtitle: "Ages 4+ & Adult Starters",
    image: "/40.webp",
    goals:
      "Master inline balance, safe falling & recovery, forward gliding, heel braking, and introductory turning with confidence.",
    schedule: "4 classes / month · 60 minutes each",
    groupSize: "Small outdoor groups (max 6–8 students)",
    monthlyPrice: "S$ 180 / month",
    threeMonthPrice: "S$ 490 (Save S$50)",
    privateMonthlyPrice: "S$ 340 / month (4 sessions)",
    privateThreeMonthPrice: "S$ 950 (12 sessions)",
    benefits: "Free safety assessment, equipment fitting guide, and graduation certificate."
  },
  {
    id: "intermediate-control",
    title: "Intermediate Control",
    subtitle: "Active Skaters & Teens",
    image: "/204.jpeg",
    goals:
      "T-stop mastery, parallel turns, crossovers, cone agility, backward skating, and park connector confidence.",
    schedule: "4 classes / month · 75 minutes each",
    groupSize: "Small groups with dedicated feedback",
    monthlyPrice: "S$ 220 / month",
    threeMonthPrice: "S$ 600 (Save S$60)",
    privateMonthlyPrice: "S$ 390 / month (4 sessions)",
    privateThreeMonthPrice: "S$ 1,100 (12 sessions)",
    benefits: "Urban obstacle maneuvering, agility challenges, and video technique review."
  },
  {
    id: "speed-rollercross",
    title: "Speed & Rollercross",
    subtitle: "Advanced & SRSC Racers",
    image: "/207.jpeg",
    goals:
      "Double-push stride mechanics, high-speed pack skating, race tactics, and competitive prep for SRSC championships.",
    schedule: "8 classes / month · 90 minutes each",
    groupSize: "High-performance training squad",
    monthlyPrice: "S$ 320 / month",
    threeMonthPrice: "S$ 880 (Save S$80)",
    privateMonthlyPrice: "S$ 450 / month (4 sessions)",
    privateThreeMonthPrice: "S$ 1,280 (12 sessions)",
    benefits: "Track strategy, race timing analysis, and competition entry support."
  }
];

const CoursesSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 rounded-full">
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>DreamSkates Academy Singapore • Stripe Checkout Active</span>
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#090d16] tracking-tight">
            Skating Course <span className="text-blue-600">Fees (SGD)</span>
          </h2>
          <p className="mt-4 text-sm text-gray-600 leading-relaxed">
            Pay safely online with <b>Stripe</b> (Visa, Mastercard, Amex, Apple Pay) or Singapore PayNow. 
            All trial lessons are <b>1 Hour for S$ 40</b> with full equipment rental included.
          </p>
          <p className="mt-2 text-xs text-gray-500 font-semibold">
            Venues: <strong>East Coast Park • Bishan • Clementi • Jurong</strong> · All Prices in <strong>SGD (S$)</strong>
          </p>
        </div>

        {/* 1-Hour Trial Spotlight Banner */}
        <div className="mb-12 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-blue-500/20">
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                1-Hour Trial Lesson Special • S$ 40
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-white">
                Ready to try inline skating? 1 Hour for just S$ 40
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Experience our certified coaching assessment at any of our 4 park hubs. Includes all pro skates and safety pads free of charge. Settle securely via Stripe in seconds.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/quick-pay?item=trial-1hr"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-400 hover:to-cyan-300 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
              >
                <CreditCard size={15} />
                <span>Pay S$40 Trial via Stripe</span>
              </Link>
              <Link
                href="/shop"
                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all border border-white/20"
              >
                <span>Browse Merchandise</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`group bg-white rounded-[24px] border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col relative ${
                course.isPopular ? "border-blue-500 ring-2 ring-blue-500/20" : "border-gray-200"
              }`}
            >
              {course.isPopular && (
                <div className="absolute top-3 right-3 z-30 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-3 left-4 right-4 z-20 text-white">
                  <h3 className="text-xl font-black leading-tight">{course.title}</h3>
                  <p className="text-xs text-blue-200 mt-0.5">{course.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">

                {/* Goals */}
                <div className="mb-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase text-gray-400 mb-1.5">
                    <SparklesIcon className="w-3.5 h-3.5 text-blue-500" /> Key Goals
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{course.goals}</p>
                </div>

                <hr className="border-dashed border-gray-200 mb-4" />

                {/* Details */}
                <ul className="space-y-2.5 mb-6 flex-1 text-xs text-gray-700">
                  <li className="flex gap-2.5">
                    <ClockIcon className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{course.schedule}</span>
                  </li>
                  <li className="flex gap-2.5">
                    <UsersIcon className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{course.groupSize}</span>
                  </li>
                  <li className="flex gap-2.5">
                    <CheckIcon className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>{course.benefits}</span>
                  </li>
                </ul>

                {/* Pricing Box */}
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-5">
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Fee Structure</p>
                    <p className="text-xl font-black text-slate-900">
                      {course.monthlyPrice}
                    </p>
                    <p className="text-[11px] text-gray-500 font-medium">
                      {course.threeMonthPrice}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-gray-200 text-xs">
                    <p className="text-[11px] text-gray-500">1-to-1 Option</p>
                    <p className="font-bold text-purple-700 text-xs">
                      {course.privateMonthlyPrice}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/quick-pay?item=${course.id}`}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20 active:scale-95"
                >
                  <CreditCard size={14} />
                  <span>Pay with Stripe</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
