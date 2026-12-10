"use client";

import React from "react";
import Link from "next/link";
import { 
  Calendar, 
  ArrowRight, 
  Award, 
  ShieldCheck, 
  Users, 
  MapPin 
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function AboutSection() {
  const { openDemoModal } = useDemoModal();

  // Internal stats with branded capsules (compact & balanced)
  const stats = [
    {
      capsule: "500+ Skaters",
      capsuleColor: "bg-blue-100 text-blue-900 border-blue-200/80",
      title: "NROC & SRF Certified",
      desc: "Accredited coaches & proven safety standards.",
      icon: Award,
    },
    {
      capsule: "100% Safety",
      capsuleColor: "bg-cyan-100 text-cyan-900 border-cyan-200/80",
      title: "Safety-First Drills",
      desc: "Safe fall techniques remove anxiety from day one.",
      icon: ShieldCheck,
    },
    {
      capsule: "Ages 4 to 55+",
      capsuleColor: "bg-indigo-100 text-indigo-900 border-indigo-200/80",
      title: "All Age Lessons",
      desc: "Small ratios for kids, teens, and adult gliders.",
      icon: Users,
    },
    {
      capsule: "Training Hub",
      capsuleColor: "bg-sky-100 text-sky-900 border-sky-200/80",
      title: "Jurong Lake Gardens",
      desc: "Scenic, safe outdoor training hub with dedicated rinks.",
      icon: MapPin,
    },
  ];

  return (
    <section id="about" className="relative py-12 sm:py-16 lg:py-20 bg-white overflow-hidden font-sans border-b border-slate-100">
      
      {/* Background Soft Ambient Tech Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none -z-0"
        style={{ 
          backgroundImage: 'radial-gradient(#2563eb 1.5px, transparent 1.5px)', 
          backgroundSize: '36px 36px' 
        }} 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* =========================================================================
            TWO-COLUMN MAIN CONTENT:
            LEFT: CIRCULAR ORBITAL VISUAL (BALANCED PROPORTIONS)
            RIGHT: COMPACT STREAMLINED CONTENT MATCHING LEFT HEIGHT
            ========================================================================= */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* --- LEFT COLUMN: CIRCULAR ORBIT WITH SATELLITE AVATARS --- */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[480px] xl:max-w-[500px] aspect-square mx-auto flex items-center justify-center select-none">
              
              {/* Dashed Orbital Track Line (radius = 42%, diameter = 84%) */}
              <div 
                className="absolute w-[84%] h-[84%] rounded-full border border-dashed border-slate-300 pointer-events-none z-0" 
              />

              {/* Center Main Circle Photo */}
              <div className="relative w-[58%] h-[58%] rounded-full overflow-hidden border-4 sm:border-[6px] border-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] z-10 group bg-slate-100">
                <img 
                  src="/2.webp" 
                  alt="DreamSkates Academy Coaches & Skaters"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Satellite 1: Top-Left (Angle ~135°, exactly on dashed orbit line) */}
              <div 
                className="absolute top-[20.3%] left-[20.3%] -translate-x-1/2 -translate-y-1/2 z-20 group"
              >
                <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full overflow-hidden border-3 sm:border-4 border-white shadow-lg group-hover:scale-110 group-hover:shadow-blue-500/20 group-hover:shadow-xl transition-all duration-300 bg-white">
                  <img 
                    src="/4.webp" 
                    alt="DreamSkates Students in Uniform"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Satellite 2: Bottom-Left (Angle ~225°, exactly on dashed orbit line) */}
              <div 
                className="absolute top-[79.7%] left-[20.3%] -translate-x-1/2 -translate-y-1/2 z-20 group"
              >
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full overflow-hidden border-3 sm:border-4 border-white shadow-lg group-hover:scale-110 group-hover:shadow-blue-500/20 group-hover:shadow-xl transition-all duration-300 bg-white">
                  <img 
                    src="/22.webp" 
                    alt="Agility Drills at Rink"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Satellite 3: Top-Right (Angle ~40°, exactly on dashed orbit line) */}
              <div 
                className="absolute top-[23%] left-[82%] -translate-x-1/2 -translate-y-1/2 z-20 group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-3 sm:border-4 border-white shadow-lg group-hover:scale-110 group-hover:shadow-blue-500/20 group-hover:shadow-xl transition-all duration-300 bg-white">
                  <img 
                    src="/19.webp" 
                    alt="Outdoor Park Session"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Satellite 4: Bottom-Right (Angle ~315°, exactly on dashed orbit line) */}
              <div 
                className="absolute top-[79.7%] left-[79.7%] -translate-x-1/2 -translate-y-1/2 z-20 group"
              >
                <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full overflow-hidden border-3 sm:border-4 border-white shadow-lg group-hover:scale-110 group-hover:shadow-blue-500/20 group-hover:shadow-xl transition-all duration-300 bg-white">
                  <img 
                    src="/24.webp" 
                    alt="Rink Practice Session"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* --- RIGHT COLUMN: TIGHT, PROPORTIONATELY BALANCED TEXT SECTION --- */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            
            {/* 1. Eyebrow Tag with dot bullet */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-600">
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-600 shrink-0" />
              <span>DreamSkates · Singapore&apos;s Premier Inline Academy</span>
            </div>

            {/* 2. Headline with Highlight Capsule Pills */}
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black text-slate-900 tracking-tight leading-[1.22] break-words">
              Master The Wheels With{" "}
              <span className="inline-block px-3 sm:px-3.5 py-0.5 rounded-2xl bg-blue-100 text-blue-900 border border-blue-200/80 text-[0.88em] align-middle shadow-2xs">
                Fearless Balance
              </span>{" "}
              <br className="hidden sm:inline" />
              Join Singapore&apos;s{" "}
              <span className="inline-block px-3.5 sm:px-4 py-0.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white text-[0.88em] align-middle shadow-md shadow-blue-500/20">
                DreamSkates Academy
              </span>
            </h2>

            {/* 3. Concise Description Paragraph */}
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Whether introducing your child to outdoor sports or mastering adult agility, DreamSkates replaces the fear of falling with NROC certified coaching, safety drills, and joyful confidence.
            </p>

            {/* 4. Compact Internal Stats with Branded Capsules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 pt-0.5">
              {stats.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-start gap-2.5 group"
                  >
                    {/* Compact Icon */}
                    <div className="w-8 h-8 rounded-full border border-blue-100 bg-blue-50/70 flex items-center justify-center text-blue-600 shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-4 h-4 transition-colors" />
                    </div>

                    {/* Stat Capsule + Content */}
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-2xs ${item.capsuleColor}`}>
                          {item.capsule}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 5. Responsive Side-by-Side Action Buttons (Saves Vertical Space) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              
              {/* Primary Pill Button: Book Trial */}
              <button
                onClick={openDemoModal}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm py-3 px-5 sm:px-6 rounded-full shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 active:scale-[0.99] transition-all cursor-pointer group"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Book 1-Hour Trial (S$40)</span>
              </button>

              {/* Secondary Pill Button: Explore Curriculum */}
              <Link
                href="/curriculum"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 text-slate-800 hover:text-blue-600 font-bold text-xs sm:text-sm py-3 px-4 sm:px-5 rounded-full transition-all cursor-pointer shadow-xs text-center"
              >
                <span>Explore Curriculum</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
