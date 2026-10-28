"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Sparkles, 
  Calendar,
  MessageCircle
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
      className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden font-sans mt-20 sm:mt-24 lg:mt-28 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 select-none"
      style={{
        backgroundColor: "#030611",
        backgroundImage: "radial-gradient(circle at 74% 38%, #1636b0 0%, #0a1740 45%, #030611 100%)",
      }}
    >
      {/* =========================================================================
          TOP REPEATING SCALLOPED WAVES (Matching Reference)
          ========================================================================= */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        {/* Continuous repeating sine/scallop wave transitioning from white navbar area */}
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
          BACKGROUND BRAND GLOWS & ACCENT DOODLES (BLACK & ELECTRIC BLUE)
          ========================================================================= */}
      {/* Ambient Electric Royal Blue glow behind image */}
      <div className="absolute top-1/4 right-1/4 w-[540px] h-[540px] bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[460px] h-[460px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating 4-pointed sparkle stars in electric cyan/sky blue */}
      <div className="absolute top-28 right-[46%] hidden lg:block z-20 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-28 right-[42%] hidden lg:block z-20 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      {/* White/Sky looped doodle squiggle */}
      <div className="absolute top-[48%] right-[48%] hidden xl:block z-20 pointer-events-none opacity-70">
        <svg className="w-9 h-9 text-sky-200" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M10 24 C 8 14, 18 10, 24 14 C 28 18, 22 28, 16 25 C 11 22, 17 12, 28 16" />
        </svg>
      </div>

      {/* Burst rays doodle */}
      <div className="absolute bottom-16 right-[44%] hidden lg:block z-20 pointer-events-none opacity-60">
        <svg className="w-8 h-8 text-sky-300" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="16" y1="2" x2="16" y2="7" />
          <line x1="16" y1="25" x2="16" y2="30" />
          <line x1="2" y1="16" x2="7" y2="16" />
          <line x1="25" y1="16" x2="30" y2="16" />
          <line x1="6.1" y1="6.1" x2="9.6" y2="9.6" />
          <line x1="22.4" y1="22.4" x2="25.9" y2="25.9" />
          <line x1="6.1" y1="25.9" x2="9.6" y2="22.4" />
          <line x1="22.4" y1="9.6" x2="25.9" y2="6.1" />
        </svg>
      </div>

      {/* =========================================================================
          MAIN CONTAINER CONTENT
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: HERO HEADLINE, BRAND ACCENTS, CTAS & STATS
              ========================================================================= */}
          <div className={`lg:col-span-6 space-y-6 sm:space-y-7 transition-all duration-1000 ease-out ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            
            {/* Top Glassmorphism Kicker Pill (Black & Electric Blue) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 backdrop-blur-md border border-blue-500/30 text-white shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-xs font-bold tracking-wide">
                DreamSkates: <span className="text-cyan-300">Singapore Premier Academy</span>
              </span>
            </div>

            {/* Signature Headline: Pure White + Electric Blue Brand Gradient */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-4xl xl:text-5xl font-black text-white tracking-tight leading-[1.08] drop-shadow-sm">
                Master the wheels at <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 drop-shadow-[0_2px_18px_rgba(37,99,235,0.45)]">
                  DreamSkates Academy
                </span>
              </h1>
              
              {/* Location Line with Brand Electric Blue Badge */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="text-white font-bold text-sm sm:text-base tracking-wide">
                  Singapore
                </span>
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-black px-3 py-0.5 rounded-full text-xs uppercase tracking-wider shadow-sm border border-cyan-400/30">
                  NROC Certified Coaches · Jurong Lake Gardens
                </span>
              </div>

              {/* Subtitle description */}
              <p className="text-slate-300 text-sm sm:text-base md:text-lg font-normal max-w-lg leading-relaxed pt-1">
                A modern, safe, and professionally designed training academy for children, teenagers, and adults to master inline skating with certified coaches.
              </p>
            </div>

            {/* CTA Button Group: Electric Royal Blue Gradient + Dark Glass Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={openDemoModal}
                className="w-full sm:w-auto group flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-8 sm:px-9 py-4 rounded-full font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-xl shadow-blue-600/35 active:scale-95 cursor-pointer border border-cyan-400/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Class</span>
              </button>

              <Link
                href="/#programs"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-white border border-blue-500/40 backdrop-blur-md px-7 py-4 rounded-full font-bold text-sm sm:text-base uppercase tracking-wider transition-all active:scale-95 text-center shadow-xs"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </Link>
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-6 pt-3 border-t border-blue-900/40 max-w-lg">
              <div>
                <div className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  500+
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  Happy Skaters
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  8+
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  Expert Coaches
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  100%
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  Safety Protocol
                </div>
              </div>
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: ONLY ONE SINGLE PROMINENT IMAGE (User's /2.webp)
              ========================================================================= */}
          <div className={`lg:col-span-6 relative flex items-center justify-center transition-all duration-1000 delay-200 ease-out ${mounted ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[480px]">
              
              {/* Single Hero Arch Photo Card */}
              <div className="relative w-full aspect-[4/4] rounded-t-[180px] sm:rounded-t-[220px] rounded-b-[36px] overflow-hidden border-4 sm:border-[5px] border-blue-500/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(37,99,235,0.25)] bg-slate-950 transition-all duration-500 hover:scale-[1.015]">
                <img 
                  src="/2.webp" 
                  alt="DreamSkates Inline Skating Singapore" 
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Subtle dark gradient overlay at bottom for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
                
                {/* Embedded bottom card info */}
                <div className="absolute bottom-5 left-5 right-5 text-white z-10">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-black px-3 py-1 rounded-full text-[11px] uppercase tracking-wider shadow-md border border-cyan-400/30">
                    Kids & Adults · All Levels
                  </span>
                  <p className="text-sm sm:text-base font-extrabold mt-2 text-white drop-shadow-md">
                    Singapore&apos;s Premier Inline Skating Academy
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          BOTTOM REPEATING SCALLOPED WAVES (Transitioning to white section below)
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
        {/* Solid white seal */}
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