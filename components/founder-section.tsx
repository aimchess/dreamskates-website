"use client";

import React from "react";
import Image from "next/image";
import { 
  Award, 
  Trophy, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  Quote, 
  MapPin, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function FounderSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="founder" className="relative py-10 sm:py-14 bg-gradient-to-b from-white via-slate-50/70 to-white font-sans overflow-hidden border-b border-slate-100">
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 -right-28 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-5 -left-28 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* =========================================================================
            COMPACT HEADER
            ========================================================================= */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3 text-cyan-500" />
            <span>Leadership & Vision • Singapore</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
            MEET THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">FOUNDER</span>
          </h2>
        </div>

        {/* =========================================================================
            COMPACT FOUNDER CARD
            ========================================================================= */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_12px_40px_-15px_rgba(15,23,42,0.08)] border border-slate-200/80 overflow-hidden p-5 sm:p-7 lg:p-8">
          <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* ---------------------------------------------------------------------
                LEFT: COMPACT IMAGE & QUICK TAG (4 Columns)
                --------------------------------------------------------------------- */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-h-[360px] bg-slate-900 shadow-lg border-2 border-slate-100 group">
                <Image
                  src="/vivien-siow.png"
                  alt="Vivien Siow - Founder of DreamSkates Academy Singapore"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  priority
                />

                {/* Subtle bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Overlaid Title & Role */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-600/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white mb-1">
                    <CheckCircle2 className="w-2.5 h-2.5 text-cyan-300" />
                    <span>Founder & Owner</span>
                  </div>
                  <h3 className="text-xl font-black italic uppercase tracking-tight text-white leading-tight">
                    Vivien Siow
                  </h3>
                  <p className="text-cyan-200 text-xs font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>DreamSkates • Singapore</span>
                  </p>
                </div>
              </div>

              {/* Quick Athlete Badge below photo */}
              <div className="mt-3 flex items-center justify-between gap-2 px-3 py-2 bg-blue-50/80 rounded-xl border border-blue-100 text-[11px] text-blue-900 font-semibold">
                <span className="flex items-center gap-1.5 truncate">
                  <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">The Rink Skater of the Month</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-blue-600 bg-white px-2 py-0.5 rounded-md border border-blue-200/60 shrink-0">
                  🇸🇬 Athlete
                </span>
              </div>
            </div>

            {/* ---------------------------------------------------------------------
                RIGHT: CONDENSED BIO, QUOTE & STATS (8 Columns)
                --------------------------------------------------------------------- */}
            <div className="md:col-span-7 lg:col-span-8 space-y-4">
              
              {/* Top Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wide">
                  🇸🇬 Singapore
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wide border border-blue-100">
                  UEN: 53497280B
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wide border border-emerald-100">
                  NROC Coaching Standards
                </span>
              </div>

              {/* Headline */}
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight uppercase italic leading-tight">
                  Vivien Siow
                </h3>
                <p className="text-blue-600 font-bold text-sm">
                  Founder & Managing Director, DreamSkates Academy
                </p>
              </div>

              {/* Condensed Bio */}
              <div className="space-y-2 text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                <p>
                  A competitive adult figure skater representing Singapore and a podium medalist at the 
                  <strong className="text-slate-900 font-semibold"> Singapore National Figure Skating Championships</strong> and 
                  <strong className="text-slate-900 font-semibold"> Singapore Adult Figure Skating Competition</strong>, Vivien Siow founded DreamSkates Academy to elevate rollersports coaching in Singapore.
                </p>
                <p>
                  Honored as <strong className="text-slate-900 font-semibold">"Adult Skater of the Month"</strong> by <em>The Rink</em>, she brings elite biomechanics, certified NROC safety protocols, and fearless falling techniques to learners of all ages—from 4-year-old beginners to active adult skaters.
                </p>
              </div>

              {/* Compact Quote */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-50/80 to-slate-50 border-l-4 border-blue-600 text-slate-800 text-xs sm:text-sm italic font-medium leading-relaxed">
                “Skating is about conquering fear, finding balance, and discovering confidence that stays with you long after the skates come off.”
              </div>

              {/* Compact 3-Column Highlights */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-center">
                  <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-blue-600" />
                    <span>Podium Finisher</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">National Championships</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-center">
                  <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span>The Rink Honoree</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Skater of the Month</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-center">
                  <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Zero-Injury Focus</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">NROC Certified Fall Safe</div>
                </div>
              </div>

              {/* Compact Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={openDemoModal}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Book 1-Hour Trial ($40)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="https://sg.linkedin.com/in/viviensiow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-[#0077b5] text-slate-700 hover:text-white border border-slate-200 hover:border-[#0077b5] text-xs font-bold transition-all group shadow-xs cursor-pointer"
                  title="View Vivien Siow on LinkedIn"
                >
                  <svg className="w-3.5 h-3.5 fill-current group-hover:text-white text-[#0077b5] transition-colors" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
