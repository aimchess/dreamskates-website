"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, MapPin, Sparkles } from "lucide-react";

interface Coach {
  id: number;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
}

const coachesData: Coach[] = [
  {
    id: 1,
    name: "Jing Yi",
    role: "Inline Skating Coach",
    experience: "2 Years Coaching Experience",
    specialty: "Recreational slalom skater",
    image: "/coach-jingyi.jpg",
  },
  {
    id: 2,
    name: "Jia Hui",
    role: "Inline Skating Coach",
    experience: "1 Year Coaching Experience",
    specialty: "Competitive slalom skater",
    image: "/coach-jiahui.jpg",
  },
  {
    id: 3,
    name: "Swee Hao",
    role: "Inline Skating Coach",
    experience: "1 Year Coaching Experience",
    specialty: "Recreational inline freestyle skater",
    image: "/coach-sweehao.jpg",
  },
  {
    id: 4,
    name: "Ying Zheng",
    role: "Inline Skating Coach",
    experience: "1 Year Coaching Experience",
    specialty: "Recreational inline freestyle skater",
    image: "/coach-yingzheng.jpg",
  },
];

export default function CoachCarousel() {
  return (
    <section id="coaches" className="py-16 sm:py-20 bg-slate-50 font-sans overflow-hidden border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span>Dedicated Instructors • Jurong Lake Gardens</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
            MEET OUR <span className="inline-block pr-2 sm:pr-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">COACHES</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 font-medium">
            Patient, dedicated instructors passionate about guiding every skater step by step.
          </p>
        </div>

        {/* 4-Coach Clean Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coachesData.map((coach) => (
            <div
              key={coach.id}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col group"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-black uppercase italic tracking-tight text-white leading-tight">
                    {coach.name}
                  </h3>
                  <p className="text-cyan-200 text-xs font-semibold mt-0.5">
                    {coach.role}
                  </p>
                </div>
              </div>

              {/* Coach Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{coach.experience}</span>
                  </div>
                  <div className="text-xs text-slate-600 font-medium bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                    <span className="font-bold text-slate-800">Specialty: </span>
                    {coach.specialty}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Jurong Lake Gardens Hub</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
