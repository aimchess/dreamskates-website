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
      className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden font-sans mt-20 sm:mt-24 lg:mt-28 pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32 select-none"
      style={{
        backgroundColor: "#030611",
        backgroundImage: "radial-gradient(circle at 50% 45%, #122b8c 0%, #08153d 50%, #030611 100%)",
      }}
    >
      {/* =========================================================================
          TOP REPEATING SCALLOPED WAVES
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
          BACKGROUND AMBIENT GLOW & WATERMARKED CREST (SCREEN BLENDED)
          ========================================================================= */}
      {/* Soft breathing radial background bloom */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[620px] md:w-[740px] aspect-square rounded-full bg-gradient-to-tr from-blue-600/35 via-cyan-400/20 to-indigo-600/25 blur-[100px] sm:blur-[140px] pointer-events-none select-none z-0 animate-pulse" />

      {/* Watermarked DreamSkates Logo with screen blending and feathered radial mask */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[480px] md:w-[600px] lg:w-[680px] aspect-square pointer-events-none select-none z-10 flex items-center justify-center opacity-18 mix-blend-screen"
        style={{
          maskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 72%)",
          WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 72%)",
        }}
      >
        <img
          src="/dreamskate-logo.png"
          alt="DreamSkates Watermark"
          className="w-full h-full object-contain filter drop-shadow-[0_0_60px_rgba(56,189,248,0.7)] animate-pulse"
        />
      </div>

      {/* Floating Sparkles in Cyan */}
      <div className="absolute top-28 left-[12%] hidden lg:block z-20 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute top-36 right-[14%] hidden lg:block z-20 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400 fill-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-28 left-[18%] hidden lg:block z-20 pointer-events-none animate-pulse">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-300 fill-cyan-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      {/* =========================================================================
          MAIN CENTERED CONTENT (CLEAN, POWERFUL & PREMIUM)
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-20 text-center">
        <div className={`space-y-6 sm:space-y-7 transition-all duration-1000 ease-out ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          
          {/* Glowing Brand Insignia & Kicker Badge */}
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 rounded-full blur-md opacity-70 animate-pulse" />
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-[#050b18] border-2 border-cyan-400/60 shadow-[0_0_25px_rgba(56,189,248,0.5)] overflow-hidden flex items-center justify-center">
                <img
                  src="/dreamskate-logo.png"
                  alt="DreamSkates Crest"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/70 border border-blue-400/30 backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-cyan-200">
                Singapore&apos;s Premier Inline Skating Academy
              </span>
            </div>
          </div>

          {/* Main Title: Dream to skate? Join Dreamskates */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight uppercase italic leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            Dream to skate? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 drop-shadow-[0_0_35px_rgba(56,189,248,0.6)]">
              Join Dreamskates
            </span>
          </h1>

          {/* Subtitle Value Proposition */}
          <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium max-w-xl mx-auto leading-relaxed drop-shadow-sm px-2">
            NROC-certified coaching, zero-fear safety drills, and joyful confidence on wheels for all ages at Jurong Lake Gardens.
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2 sm:pt-3">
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
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-slate-900/80 hover:bg-slate-800 text-white border border-blue-400/30 backdrop-blur-md px-7 py-4 rounded-full font-bold text-sm sm:text-base uppercase tracking-wider transition-all active:scale-95 text-center shadow-xs hover:border-cyan-400/50"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/30" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Trust Highlights Micro-Pills */}
          <div className="pt-3 sm:pt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-slate-300 text-xs font-bold">
            <div className="flex items-center gap-2 bg-blue-950/40 px-3.5 py-1.5 rounded-full border border-blue-500/20">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
              <span>NROC Certified Coaches</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-950/40 px-3.5 py-1.5 rounded-full border border-blue-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>Free Rental Skates &amp; Gear</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-950/40 px-3.5 py-1.5 rounded-full border border-blue-500/20">
              <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              <span>Ages 4 to 65+</span>
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          BOTTOM REPEATING SCALLOPED WAVES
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
