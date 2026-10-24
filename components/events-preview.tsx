"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Activity, 
  Zap, 
  Trophy, 
  ChevronRight, 
  ArrowRight 
} from "lucide-react";

const programs = [
  {
    title: "Beginner",
    level: "Stage 01",
    icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
    bg: "bg-blue-50",
    topics: ["Balance and posture", "Basic movements", "Safe falling & recovery", "Starting and stopping", "Forward skating"]
  },
  {
    title: "Intermediate",
    level: "Stage 02",
    icon: <Activity className="w-5 h-5 text-amber-600" />,
    bg: "bg-amber-50",
    topics: ["Crossovers", "Turning techniques", "Speed control", "Backward skating", "Endurance drills"]
  },
  {
    title: "Advanced",
    level: "Stage 03",
    icon: <Zap className="w-5 h-5 text-emerald-600" />,
    bg: "bg-emerald-50",
    topics: ["Professional techniques", "Speed skating drills", "Advanced maneuvering", "Stamina training", "Competition prep"]
  },
  {
    title: "Competitive",
    level: "Stage 04",
    icon: <Trophy className="w-5 h-5 text-rose-600" />,
    bg: "bg-rose-50",
    topics: ["Race strategies", "Performance analysis", "Speed development", "Professional discipline", "Mental preparation"]
  }
];

export default function TrainingCurriculum() {
  return (
    <section className="py-16 md:py-24 bg-white font-sans">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* --- CENTERED SIMPLE HEADER --- */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight mb-4">
            Our Training <span className="text-blue-600">Curriculum</span>
          </h2>
          <p className="text-slate-500 font-medium text-sm md:text-base">
            From first steps to professional competitions, our structured 4-stage program ensures every student progresses safely and effectively.
          </p>
        </div>

        {/* --- COMPACT 4-COLUMN GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, idx) => (
            <div 
              key={idx} 
              className="group bg-white border border-slate-100 rounded-[2rem] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Icon & Level */}
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 ${program.bg} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  {program.icon}
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {program.level}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-black text-slate-900 uppercase italic mb-6">
                {program.title}
              </h3>

              {/* Topics List */}
              <ul className="space-y-3 mb-8 flex-grow">
                {program.topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">
                    <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" strokeWidth={3} />
                    {topic}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link href="/contact" className="block">
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl text-xs font-black uppercase italic tracking-widest hover:bg-blue-600 transition-colors group/btn">
                  Enroll Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Helper Text */}
        <div className="mt-12 text-center">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Assessments available for all new students
          </p>
        </div>
      </div>
    </section>
  );
}