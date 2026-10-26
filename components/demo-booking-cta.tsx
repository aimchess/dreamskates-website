"use client";

import React from "react";
import { 
  Calendar, 
  MessageCircle, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Star,
  CheckCircle2
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function DemoBookingCTA() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 font-sans relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* =========================================================================
            COMPACT HIGH-TECH CTA CARD CONTAINER
            ========================================================================= */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-[#0c1527] to-slate-950 border border-blue-500/30 shadow-[0_25px_60px_-15px_rgba(37,99,235,0.25)]">
          
          {/* Subtle Ambient Tech Dot Pattern */}
          <div 
            className="absolute inset-0 opacity-15 pointer-events-none" 
            style={{ 
              backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', 
              backgroundSize: '24px 24px' 
            }} 
          />

          {/* Soft Colored Ambient Radial Blooms */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />

          {/* Card Content Grid */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-9 lg:p-12">
            
            {/* ---------------------------------------------------------------------
                LEFT COLUMN: PUNCHY COPY, TRUST BADGES & DUAL ACTION BUTTONS
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
              
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[11px] sm:text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>1-Hour Trial Lesson • S$ 40 (All Gear Included)</span>
              </div>

              {/* Punchy Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter leading-[1.15]">
                Master The Wheels.{" "}
                <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-300">
                  Start Fearlessly Today.
                </span>
              </h2>

              {/* Compact Subtitle */}
              <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed max-w-lg mx-auto lg:mx-0">
                Join Singapore&apos;s premier inline skating academy. ICP &amp; SRF certified coaching for kids from age 4, teens, and adult gliders across 4 safe islandwide park hubs.
              </p>

              {/* Trust Micro-Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Zero-Fall Fear Protocol</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300">
                  <Award className="w-3.5 h-3.5 text-blue-400" />
                  <span>ICP &amp; SRF Certified</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>4 Islandwide Hubs</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-bold text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Gear Guidance Included</span>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                
                {/* 1. Primary: Book Free Trial (Triggers Modal) */}
                <button
                  onClick={openDemoModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black uppercase italic tracking-wider py-3.5 sm:py-3 px-6 sm:px-7 rounded-2xl shadow-xl shadow-blue-600/35 active:scale-95 transition-all text-xs sm:text-sm cursor-pointer group"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free Trial</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>

                {/* 2. Secondary: Direct WhatsApp Chat */}
                <a
                  href="https://wa.me/6584258329"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-black uppercase italic tracking-wider py-3.5 sm:py-3 px-5 sm:px-6 rounded-2xl shadow-xl shadow-emerald-500/25 active:scale-95 transition-all text-xs sm:text-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Chat</span>
                </a>

              </div>

            </div>

            {/* ---------------------------------------------------------------------
                RIGHT COLUMN: COMPACT 3D PRO SKATE VISUAL & SOCIAL PROOF BADGES
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
              
              {/* Radial Cyan Glow Behind Skate */}
              <div className="absolute w-56 sm:w-64 h-56 sm:h-64 bg-cyan-400/25 rounded-full blur-[70px] pointer-events-none -z-0" />

              {/* Floating Container */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] flex flex-col items-center">
                
                {/* Top Floating Rating Badge */}
                <div className="self-end -mb-3 z-20 inline-flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/80 shadow-lg text-[11px] font-bold text-white">
                  <div className="flex text-[#FBBC04]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#FBBC04]" />
                    ))}
                  </div>
                  <span className="text-slate-300">4.9 · 230+ Reviews</span>
                </div>

                {/* 3D DreamSkates Pro Inline Skate Render */}
                <div className="relative group transition-transform duration-500 hover:scale-105">
                  <img
                    src="/1.png"
                    alt="DreamSkates Academy Pro Inline Skate"
                    className="w-full h-auto max-h-[220px] sm:max-h-[240px] object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.5)]"
                  />
                  {/* Ground Shadow */}
                  <div className="w-3/4 h-3 bg-black/50 mx-auto rounded-full blur-md -mt-2" />
                </div>

                {/* Bottom Floating Social Proof Badge */}
                <div className="self-start -mt-2 z-20 inline-flex items-center gap-2.5 bg-slate-900/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-lg text-[11px] font-bold text-white">
                  {/* Verified Student Avatars */}
                  <div className="flex -space-x-1.5">
                    <img 
                      src="/1.webp" 
                      alt="Student" 
                      className="w-5 h-5 rounded-full object-cover border border-white" 
                    />
                    <img 
                      src="/2.webp" 
                      alt="Student" 
                      className="w-5 h-5 rounded-full object-cover border border-white" 
                    />
                    <img 
                      src="/3.webp" 
                      alt="Student" 
                      className="w-5 h-5 rounded-full object-cover border border-white" 
                    />
                  </div>
                  <span className="text-slate-200">500+ Active Skaters</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}