"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, MapPin, Clock } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function ProgramsHubPage() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      
      {/* Sleek Hero Header */}
      <section className="relative w-full pt-32 pb-16 sm:pt-36 sm:pb-20 bg-slate-950 text-white overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[350px] h-[250px] bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-cyan-300 text-xs font-black uppercase tracking-wider mb-4">
            <Sparkles size={13} className="text-cyan-400" />
            <span>NROC Certified Syllabus • Jurong Lake Gardens</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tight leading-tight mb-3">
            Skating <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">Programs</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto font-medium mb-6">
            Watch our structured Level 1 and Level 2 progressions in action.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
              <MapPin size={13} className="text-cyan-400" />
              Jurong Lake Gardens
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
              <Clock size={13} className="text-cyan-400" />
              Trial Class: $40 for 1 Hour
            </span>
          </div>
        </div>
      </section>

      {/* Videos Section: Level 1 & Level 2 Showcase in 9:16 Portrait */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl -mt-8 relative z-20 space-y-10">
        
        {/* LEVEL 1 SHOWCASE CARD */}
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* 9:16 Portrait Video Player */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-slate-900 group">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/level1-stand-fall.jpg"
                  className="w-full h-full object-cover"
                >
                  <source src="/level-1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute top-3 left-3 pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md">
                    Level 1 Demo
                  </span>
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-700">
                  Ages 4+ • Beginners
                </span>
                <span className="text-xs font-bold text-slate-500">
                  8 Core Skills
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                Level 1: <span className="text-blue-600">Foundation &amp; Balance</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                First-time skaters master upright stance, zero-fear safe falling, smooth glides, and reliable stops.
              </p>

              {/* Key Skills Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {[
                  "Stand Up & Safe Fall Recovery",
                  "Swizzles (Inside Edge Propulsion)",
                  "11-Roll Parallel Glide",
                  "Heel Brake & A-Frame Stops",
                  "Scissor Roll Over Cracks",
                  "Scooter Turns & Edge Balance"
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-semibold">
                    <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  onClick={openDemoModal}
                  className="py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Book Trial ($40 / 1 hr)</span>
                  <ArrowRight size={14} />
                </button>
                <Link
                  href="/programs/level-1"
                  className="py-3.5 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  View Full Syllabus
                </Link>
                <a
                  href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Level%201%20Foundation%20program."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* LEVEL 2 SHOWCASE CARD */}
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* 9:16 Portrait Video Player */}
            <div className="lg:col-span-5 flex justify-center lg:order-2">
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-slate-900 group">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/level2-crossover-turn.jpg"
                  className="w-full h-full object-cover"
                >
                  <source src="/level-2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute top-3 left-3 pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-600 text-white shadow-md">
                    Level 2 Demo
                  </span>
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 space-y-5 lg:order-1">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-100 text-cyan-800">
                  Ages 5+ • Intermediate
                </span>
                <span className="text-xs font-bold text-slate-500">
                  10 Dynamic Maneuvers
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                Level 2: <span className="text-cyan-600">Agility &amp; Reverse Speed</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Confident skaters develop reverse skating flow, downhill slope speed control, and razor-sharp crossover acceleration.
              </p>

              {/* Key Skills Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {[
                  "Backward Swizzles & Scootering",
                  "Backward C-Cuts for Reverse Speed",
                  "Toe Roll & Single-Foot Glides",
                  "Downhill Slope T-Stop Braking",
                  "Dynamic 180° Spin Stop",
                  "Parallel & Crossover Turns"
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-semibold">
                    <CheckCircle2 size={16} className="text-cyan-600 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  onClick={openDemoModal}
                  className="py-3.5 px-6 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Book Trial ($40 / 1 hr)</span>
                  <ArrowRight size={14} />
                </button>
                <Link
                  href="/programs/level-2"
                  className="py-3.5 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  View Full Syllabus
                </Link>
                <a
                  href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Level%202%20Intermediate%20program."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Quick Booking Strip */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight">
              Ready to Join Us at Jurong Lake Gardens?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 font-medium">
              Trial classes are 1 hour for S$ 40. Free rental skates and gear provided.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={openDemoModal}
              className="py-3.5 px-6 rounded-2xl bg-white text-blue-900 hover:bg-blue-50 font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
            >
              Book Trial ($40)
            </button>
            <a
              href="https://wa.me/6588549745"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
