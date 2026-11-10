"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Calendar,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const { openDemoModal } = useDemoModal();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section 
      className="relative min-h-[92vh] sm:min-h-[96vh] flex items-center justify-center overflow-hidden font-sans bg-black mt-20 sm:mt-24 lg:mt-28 pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 select-none"
      style={{
        backgroundColor: "#000000",
      }}
    >
      {/* =========================================================================
          TOP REPEATING SCALLOPED WAVES (Smooth transition from white navbar)
          ========================================================================= */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="scallop-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#scallop-wave-top)" />
        </svg>
      </div>

      {/* =========================================================================
          AMBIENT NEON BLUE & CYAN LIGHTING EFFECTS (AGAINST PURE BLACK)
          ========================================================================= */}
      {/* Soft breathing radial background bloom behind top neon logo */}
      <div className="absolute top-24 sm:top-28 left-1/2 -translate-x-1/2 w-[380px] sm:w-[520px] md:w-[640px] aspect-square rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/25 to-indigo-600/20 blur-[100px] sm:blur-[140px] pointer-events-none select-none z-0 animate-pulse" />

      {/* Floating Sparkles in Cyan */}
      <div className="absolute top-28 left-[10%] hidden lg:block z-10 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute top-36 right-[12%] hidden lg:block z-10 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-28 left-[14%] hidden lg:block z-10 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-300 fill-cyan-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-32 right-[15%] hidden lg:block z-10 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-300 fill-cyan-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      {/* =========================================================================
          MAIN CENTERED CONTENT: UNOBSTRUCTED NEON LOGO AT TOP + TEXT BELOW
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-20 text-center">
        <div className={`transition-all duration-1000 ease-out ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          
          {/* =====================================================================
              1. UNOBSTRUCTED PROMINENT NEON LOGO CENTERED AT TOP
              ===================================================================== */}
          <div className="flex justify-center mb-6 sm:mb-8 pt-2 sm:pt-4">
            <div className="relative group">
              {/* Radial Neon Aura behind emblem */}
              <div className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-to-tr from-blue-600/40 via-cyan-400/30 to-indigo-600/30 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-700 animate-pulse pointer-events-none" />
              
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 md:w-68 md:h-68 rounded-full overflow-hidden border-2 border-cyan-400/60 shadow-[0_0_55px_rgba(56,189,248,0.55)] bg-black flex items-center justify-center">
                <img
                  src="/dreamskates-neon-logo.jpg"
                  alt="DreamSkates Neon Academy Crest"
                  className="w-full h-full object-cover rounded-full select-none"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* =====================================================================
              2. TEXT CONTENT BROUGHT DOWN (CLEAR, IMPACTFUL, NO OVERLAP)
              ===================================================================== */}
          <div className="space-y-5 sm:space-y-6 max-w-4xl mx-auto">
            {/* Main Title: Dream to skate? Join Dreamskates */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight uppercase italic leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              Dream to skate? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 drop-shadow-[0_0_35px_rgba(56,189,248,0.7)]">
                Join Dreamskates
              </span>
            </h1>

            {/* Subtitle Value Proposition */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium max-w-xl mx-auto leading-relaxed drop-shadow-sm px-2">
              NROC-certified coaching, zero-fear safety drills, and joyful confidence on wheels for all ages at Jurong Lake Gardens.
            </p>

            {/* Dual Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
              <button
                onClick={openDemoModal}
                className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-9 sm:px-11 py-4 sm:py-4.5 rounded-full font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-2xl shadow-blue-600/40 hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 cursor-pointer border border-cyan-400/40"
              >
                <Calendar className="w-5 h-5 text-cyan-100" />
                <span>Book 1-Hour Trial (S$40)</span>
                <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-slate-900/90 hover:bg-slate-800 text-white border border-blue-400/40 backdrop-blur-md px-7 py-4 rounded-full font-bold text-sm sm:text-base uppercase tracking-wider transition-all active:scale-95 text-center shadow-md hover:border-cyan-400/60"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/30" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            {/* Trust Highlights Micro-Pills */}
            <div className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-slate-300 text-xs font-bold">
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                <span>NROC Certified Coaches</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>Free Rental Skates &amp; Gear</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                <span>Ages 4 to 65+</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          BOTTOM REPEATING SCALLOPED WAVES (Transition to white section below)
          ========================================================================= */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="scallop-wave-bottom" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 24 H 56 V 4 C 45.8 4, 38.2 20, 28 20 C 17.8 20, 10.2 4, 0 4 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#scallop-wave-bottom)" />
        </svg>
        <div className="w-full h-1 bg-white" />
      </div>

      {/* =========================================================================
          FLOATING WHATSAPP CTA PILL
          ========================================================================= */}
      <a
        href="https://wa.me/6588549745"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full font-black text-xs sm:text-sm shadow-2xl shadow-black/50 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 fill-white" />
        <span>Chat on WhatsApp</span>
        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
      </a>

    </section>
  );
}
