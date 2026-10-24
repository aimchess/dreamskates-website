"use client";

import React from "react";
import { Trophy, Medal, MapPin, Award, Star } from "lucide-react";

const AchievementCard = ({ year, title, location, category }: any) => (
  <div className="flex gap-4 p-4 border-b border-gray-100 last:border-0 hover:bg-slate-50 transition-colors group">
    <div className="text-sm font-bold text-blue-600 w-12 shrink-0 pt-1">{year}</div>
    <div className="flex-grow">
      <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
        {title}
      </h4>
      <div className="flex items-center gap-2 mt-1">
        <MapPin size={12} className="text-slate-400" />
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {location}
        </span>
      </div>
    </div>
    <div className="hidden sm:flex items-center">
      <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 rounded text-slate-600 uppercase">
        {category}
      </span>
    </div>
  </div>
);

export default function AchievementsSection() {
  const highlights = [
    { year: "2024", title: "Singapore Rollersports Championships (SRSC) Rollercross", location: "Singapore", category: "National" },
    { year: "2024", title: "Official Launch & Registration (UEN: 53497280B)", location: "Singapore", category: "Official" },
    { year: "2024", title: "NTU Singapore Campus Skate Interest Group", location: "Jurong West", category: "Community" },
    { year: "2024", title: "East Coast Park (ECP) Outdoor Training Hub", location: "East Coast", category: "Academy" },
    { year: "2023", title: "ICP International Certified Coaching Standard", location: "Singapore", category: "Coaching" },
    { year: "2023", title: "Bishan & Jurong Lake Junior Skating Clinics", location: "Singapore", category: "Youth" },
  ];

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 border-b border-gray-100 pb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Professional Achievements
          </h2>
          <p className="text-slate-500 text-sm font-medium">
            DreamSkates Academy’s competitive journey, SRSC Rollercross participation, and coaching milestones in Singapore.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left: Summary Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                  <Star size={20} fill="white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Standard</p>
                  <p className="text-lg font-bold text-slate-900">ICP & SRF Aligned</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured progressive training aligned with Singapore Rollersports Federation and international ICP coaching standards.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-gray-100 rounded-2xl">
                <Trophy size={18} className="text-amber-500 mb-2" />
                <p className="text-xl font-bold text-slate-900">SRSC</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Rollercross</p>
              </div>
              <div className="p-4 border border-gray-100 rounded-2xl">
                <Award size={18} className="text-blue-500 mb-2" />
                <p className="text-xl font-bold text-slate-900">500+</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Skaters Guided</p>
              </div>
            </div>
          </div>

          {/* Right: The List */}
          <div className="lg:col-span-2 border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 px-6 py-3 border-b border-gray-100">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Milestone Timeline</span>
            </div>
            <div className="divide-y divide-gray-100 px-2">
              {highlights.map((item, index) => (
                <AchievementCard key={index} {...item} />
              ))}
            </div>
            <div className="p-4 bg-slate-50 text-center">
              <p className="text-xs text-slate-400 font-medium italic">
                *Started competitive journey in 2012 with Roller Hockey Premier League
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}