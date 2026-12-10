"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Award, Users, Trophy } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function MissionVisionSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="mission-vision" className="relative py-14 sm:py-20 lg:py-24 bg-white font-sans overflow-hidden border-b border-slate-100">
      
      {/* Background Subtle Tech Ambient Grid */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ 
          backgroundImage: 'radial-gradient(#2563eb 1.5px, transparent 1.5px)', 
          backgroundSize: '36px 36px' 
        }} 
      />
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* =========================================================================
            HEADER EYEBROW & TITLE
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span>DreamSkates Academy Singapore • Purpose & Future</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-[1.1] mb-3">
            VISION & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">MISSION</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            Guided by international coaching standards and a passion for rollersports, 
            here is what fuels our coaches every day across Singapore.
          </p>
        </div>

        {/* =========================================================================
            DESKTOP DIAGONAL SPLIT CARD (MATCHING REFERENCE DESIGN EXACTLY)
            ========================================================================= */}
        <div className="hidden md:block relative w-full max-w-5xl lg:max-w-6xl mx-auto min-h-[480px] lg:min-h-[520px] rounded-3xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] border border-slate-100 bg-white">
          
          {/* Dual Angled Polygons SVG Layer */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            viewBox="0 0 1000 520" 
            preserveAspectRatio="none"
          >
            <defs>
              {/* Vision Gradient: Electric Blue into Deep Tech Navy */}
              <linearGradient id="brandVisionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="35%" stopColor="#2563eb" />
                <stop offset="70%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#0a1740" />
              </linearGradient>

              {/* Mission Gradient: Crisp White / Light Ice Blue Tint */}
              <linearGradient id="brandMissionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#f8faff" />
                <stop offset="100%" stopColor="#e8f1fc" />
              </linearGradient>

              {/* Soft Drop Shadow along the diagonal line */}
              <filter id="splitShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="4" dy="0" stdDeviation="6" floodColor="#0a1740" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* RIGHT SIDE: MISSION BACKGROUND (with rounded top-right corner) */}
            <path 
              d="M 728 0 L 920 0 Q 1000 0 1000 80 L 1000 520 L 232 520 Z" 
              fill="url(#brandMissionGrad)" 
            />

            {/* LEFT SIDE: VISION BACKGROUND (Angled with rounded bottom-left corner) */}
            <path 
              d="M 0 0 L 720 0 L 224 520 L 80 520 Q 0 520 0 440 Z" 
              fill="url(#brandVisionGrad)"
              filter="url(#splitShadow)"
            />
          </svg>

          {/* -----------------------------------------------------------------------
              VISION CONTENT (Top-Left text + Bottom-Left Eye Icon)
              ----------------------------------------------------------------------- */}
          <div className="absolute top-0 left-0 bottom-0 w-[55%] flex flex-col justify-between p-8 lg:p-12 z-10 pointer-events-auto">
            
            {/* Top-Left: OUR VISION Title and Paragraph */}
            <div className="max-w-[340px] lg:max-w-[400px]">
              <h3 className="font-black uppercase italic tracking-tight leading-none mb-3 text-white">
                <span className="text-3xl lg:text-4xl block font-extrabold text-white/90">OUR</span>
                <span className="text-4xl lg:text-5xl block text-white drop-shadow-md">VISION</span>
              </h3>
              <p className="text-slate-100 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-medium drop-shadow-sm">
                To establish Singapore’s premier academy for rollersports excellence, 
                sparking active outdoor lifestyles, lifelong confidence, mental resilience, 
                and championship rollercross athletes.
              </p>
            </div>

            {/* Bottom-Left: Eye Icon (Exact icon from reference) */}
            <div className="pt-6">
              <svg 
                viewBox="0 0 64 64" 
                fill="none" 
                className="w-14 h-14 lg:w-16 lg:h-16 text-white drop-shadow-md"
              >
                {/* Outer Almond Eye Shape */}
                <path 
                  d="M6 32 C 16 16, 48 16, 58 32 C 48 48, 16 48, 6 32 Z" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                  strokeLinejoin="round" 
                />
                {/* Iris Outer Ring */}
                <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="4" />
                {/* Center Filled Pupil */}
                <circle cx="32" cy="32" r="4.5" fill="currentColor" />
              </svg>
            </div>

          </div>

          {/* -----------------------------------------------------------------------
              MISSION CONTENT (Top-Right Target Icon + Bottom-Right text)
              ----------------------------------------------------------------------- */}
          <div className="absolute top-0 right-0 bottom-0 w-[55%] flex flex-col justify-between p-8 lg:p-12 z-10 pointer-events-auto">
            
            {/* Top-Right: Target Icon with Dart (Exact icon from reference) */}
            <div className="flex justify-end pr-2">
              <svg 
                viewBox="0 0 64 64" 
                fill="none" 
                className="w-14 h-14 lg:w-16 lg:h-16 text-[#0f2b5c] drop-shadow-sm"
              >
                {/* Outer Target Circle */}
                <circle cx="30" cy="34" r="22" stroke="currentColor" strokeWidth="3.5" />
                {/* Middle Concentric Ring */}
                <circle cx="30" cy="34" r="14" stroke="currentColor" strokeWidth="3" />
                {/* Bullseye Center */}
                <circle cx="30" cy="34" r="6" fill="currentColor" />
                {/* Dart Shaft Hitting Bullseye from Top-Right */}
                <path d="M54 10 L34 30" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                {/* Dart Flight Feathers */}
                <path d="M54 10 L45 10 M54 10 L54 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M50 14 L46 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Bottom-Right: OUR MISSION Title and Paragraph */}
            <div className="self-end text-left max-w-[340px] lg:max-w-[400px]">
              <h3 className="font-black uppercase italic tracking-tight leading-none mb-3 text-[#0f2b5c]">
                <span className="text-3xl lg:text-4xl block font-extrabold text-blue-900">OUR</span>
                <span className="text-4xl lg:text-5xl block text-[#0f2b5c]">MISSION</span>
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-medium">
                To empower every child, teenager, and adult with fearless balance, 
                precision stride mechanics, and the lifelong freedom of wheels through NROC certified coaching.
              </p>
            </div>

          </div>

        </div>

        {/* =========================================================================
            MOBILE RESPONSIVE STACKED CARDS (< md screens)
            ========================================================================= */}
        <div className="grid md:hidden grid-cols-1 gap-6">
          
          {/* Mobile Vision Card */}
          <div className="relative rounded-3xl rounded-bl-[60px] bg-gradient-to-br from-blue-600 via-blue-700 to-[#0a1740] p-7 text-white shadow-xl shadow-blue-950/20 overflow-hidden">
            <div className="relative z-10 space-y-4">
              <h3 className="font-black uppercase italic tracking-tight leading-none text-white">
                <span className="text-2xl block text-white/90">OUR</span>
                <span className="text-3xl block text-white">VISION</span>
              </h3>
              <p className="text-slate-100 text-sm leading-relaxed font-medium">
                To establish Singapore’s premier academy for rollersports excellence, 
                sparking active outdoor lifestyles, lifelong confidence, mental resilience, 
                and championship rollercross athletes.
              </p>
              <div className="pt-2 flex items-center justify-start">
                <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-white">
                  <path d="M6 32 C 16 16, 48 16, 58 32 C 48 48, 16 48, 6 32 Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
                  <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="4" />
                  <circle cx="32" cy="32" r="4.5" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>

          {/* Mobile Mission Card */}
          <div className="relative rounded-3xl rounded-tr-[60px] bg-gradient-to-br from-white via-blue-50/50 to-slate-100 border border-slate-200/80 p-7 text-slate-900 shadow-xl shadow-slate-200/50 overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="flex justify-end">
                <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-[#0f2b5c]">
                  <circle cx="30" cy="34" r="22" stroke="currentColor" strokeWidth="3.5" />
                  <circle cx="30" cy="34" r="14" stroke="currentColor" strokeWidth="3" />
                  <circle cx="30" cy="34" r="6" fill="currentColor" />
                  <path d="M54 10 L34 30" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M54 10 L45 10 M54 10 L54 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="font-black uppercase italic tracking-tight leading-none text-[#0f2b5c]">
                <span className="text-2xl block text-blue-900">OUR</span>
                <span className="text-3xl block text-[#0f2b5c]">MISSION</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                To empower every child, teenager, and adult with fearless balance, 
                precision stride mechanics, and the lifelong freedom of wheels through NROC certified coaching.
              </p>
            </div>
          </div>

        </div>

        {/* =========================================================================
            BOTTOM TRUST PILLS / TRIAL ACTION BAR
            ========================================================================= */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-xs sm:text-sm font-bold text-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Safety Is Our Top Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-600 shrink-0" />
              <span>NROC Certified Coaches</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Small 1:5 Coaching Ratios</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={openDemoModal}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md active:scale-95 transition-all cursor-pointer"
            >
              Book Trial Class
            </button>
            <Link
              href="/curriculum"
              className="text-slate-600 hover:text-blue-600 text-xs font-black uppercase tracking-wider transition-colors flex items-center gap-1"
            >
              <span>Curriculum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
