"use client";

import React from "react";
import Image from "next/image";
import { 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  HeartHandshake
} from "lucide-react";

interface Founder {
  name: string;
  role: string;
  image: string;
  bio: string;
}

const founders: Founder[] = [
  {
    name: "Vivien Siow",
    role: "Co-Founder & Head Coach",
    image: "/coach-vivien.jpg",
    bio: "With 10+ years of experience in inline skating and sports coaching (since 2016), Vivien combines competitive excellence with a passion for nurturing skaters of all levels. With her background in competitive figure skating (Singapore National Figure Skating Championships 2022 & 2023), she breaks down balance, edge control, and biomechanics into clear, simple steps on wheels. Vivien is an NROC SG-Coach Level 1 certified coach with Basic First Aid (CPR + AED) certification, dedicated to helping learners of all ages overcome fear and build lasting confidence."
  },
  {
    name: "Leonard Tan",
    role: "Co-Founder & Head Coach",
    image: "/coach-leonard.jpg",
    bio: "Tapping on his 10+ years of experience in inline skating and sports coaching (since 2016), Leonard leads the coaching team at Dreamskates Academy, ensuring consistent high-quality coaching by all instructors. As a NROC SG-Coach Level 1 and Basic First Aid (CPR + AED) certified coach, he is committed to fostering a safe, structured, and encouraging environment—guiding young learners to adults as they master the fundamentals at their own pace."
  }
];

const badges = [
  {
    title: "10+ Years Coaching Experience",
    subtitle: "Over a decade dedicated to roller sports",
    icon: Award,
    color: "text-blue-600 bg-blue-50 border-blue-200"
  },
  {
    title: "NROC Certified Coaches",
    subtitle: "National Registry of Coaches Singapore",
    icon: ShieldCheck,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200"
  },
  {
    title: "First Aid & AED Certified",
    subtitle: "Complete safety protocol & CPR trained",
    icon: HeartHandshake,
    color: "text-cyan-600 bg-cyan-50 border-cyan-200"
  }
];

export default function FounderSection() {
  return (
    <section id="founders" className="relative py-14 sm:py-20 bg-gradient-to-b from-white via-slate-50/70 to-white font-sans overflow-hidden border-b border-slate-100">
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 -right-28 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-28 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* =========================================================================
            HEADER: "MEET THE FOUNDERS"
            ========================================================================= */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
            MEET THE <span className="inline-block pr-2 sm:pr-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">FOUNDERS</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 font-medium">
            Dedicated leadership guiding every skater’s journey at Jurong Lake Gardens.
          </p>
        </div>

        {/* =========================================================================
            2 FOUNDERS SIDE-BY-SIDE GRID
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-12 sm:mb-16">
          {founders.map((founder, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl shadow-[0_12px_40px_-15px_rgba(15,23,42,0.08)] border border-slate-200/90 overflow-hidden flex flex-col group hover:shadow-xl hover:border-blue-300 transition-all duration-300"
            >
              {/* Photo Frame */}
              <div className="relative h-72 sm:h-80 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={founder.image}
                  alt={`${founder.name} - ${founder.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  priority={idx === 0}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent pointer-events-none" />

                {/* Overlaid Title & Role */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-600/90 backdrop-blur-md text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white mb-2 shadow-sm">
                    <CheckCircle2 className="w-3 h-3 text-cyan-300" />
                    <span>{founder.role}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-white leading-tight">
                    {founder.name}
                  </h3>
                  <p className="text-cyan-200 text-xs font-medium flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>DreamSkates • Singapore</span>
                  </p>
                </div>
              </div>

              {/* Bio Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================================
            BOTTOM BADGES
            ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-2">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <div 
                key={i} 
                className={`p-5 rounded-2xl border ${b.color} flex items-center gap-4 shadow-xs`}
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm sm:text-base leading-snug uppercase italic tracking-tight">
                    {b.title}
                  </h4>
                  <p className="text-slate-500 text-xs font-medium mt-0.5">
                    {b.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
