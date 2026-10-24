"use client";

import React from 'react';
import { CheckIcon, ClockIcon, UsersIcon, SparklesIcon } from 'lucide-react';

interface Course {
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
}

const courses: Course[] = [
  {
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
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold text-blue-700 bg-blue-100 rounded-full">
            ⚡ DreamSkates Academy Singapore
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#090d16] tracking-tight">
            Skating Course <span className="text-blue-600">Fees (SGD)</span>
          </h2>
          <p className="mt-4 text-sm text-gray-500">
            Venues: <strong>East Coast Park • Bishan • Clementi • Jurong</strong> · All Prices in <strong>SGD (S$)</strong>
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-white rounded-[24px] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-4 left-6 z-20 text-white">
                  <h3 className="text-2xl font-bold">{course.title}</h3>
                  <p className="text-sm opacity-90">{course.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">

                {/* Goals */}
                <div className="mb-6">
                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-2">
                    <SparklesIcon className="w-4 h-4" /> Goals
                  </h4>
                  <p className="text-sm text-gray-600">{course.goals}</p>
                </div>

                <hr className="border-dashed border-gray-200 mb-6" />

                {/* Details */}
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex gap-3">
                    <ClockIcon className="w-5 h-5 text-blue-500 mt-0.5" />
                    <span className="text-sm text-gray-700">{course.schedule}</span>
                  </li>
                  <li className="flex gap-3">
                    <UsersIcon className="w-5 h-5 text-blue-500 mt-0.5" />
                    <span className="text-sm text-gray-700">{course.groupSize}</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckIcon className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-sm text-gray-700">{course.benefits}</span>
                  </li>
                </ul>

                {/* Pricing */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-700">Group Classes</p>
                    <p className="text-lg font-bold text-[#1a1a4b]">
                      {course.monthlyPrice}
                    </p>
                    <p className="text-xs text-gray-500">
                      3 Months: {course.threeMonthPrice}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm font-semibold text-gray-700">1-to-1 Coaching</p>
                    <p className="text-sm font-bold text-purple-600">
                      {course.privateMonthlyPrice}
                    </p>
                    <p className="text-xs text-gray-500">
                      3 Months: {course.privateThreeMonthPrice}
                    </p>
                  </div>
                </div>

                <button className="w-full mt-6 py-3 rounded-xl border-2 border-[#1a1a4b] text-[#1a1a4b] font-bold text-sm uppercase hover:bg-[#1a1a4b] hover:text-white transition">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
