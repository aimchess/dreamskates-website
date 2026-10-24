"use client";

import React from "react";
import Link from "next/link";
import ProgramsSection from "@/components/programs-section";
import DemoBookingCTA from "@/components/demo-booking-cta";
import TestimonialsSection from "@/components/testimonials-section";
import { ChevronRight, Layers, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

export default function ProgramsHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-14">
      
      {/* Hero Banner */}
      <div className="relative w-full overflow-hidden mt-20 pt-28 pb-32 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-40 font-sans flex items-center justify-center min-h-[500px] sm:min-h-[560px] bg-slate-950">
        
        {/* Top Scallop Wave */}
        <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
          <svg className="w-full h-4 sm:h-5 md:h-6 block" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1000 24">
            <defs>
              <pattern id="programs-hub-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
                <path d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" fill="#ffffff" />
              </pattern>
            </defs>
            <rect width="100%" height="24" fill="url(#programs-hub-wave-top)" />
          </svg>
        </div>

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/23.webp" 
            alt="DreamSkates Academy Singapore Programs"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-[#030611]/95 via-[#030611]/40 to-[#030611]/60" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none z-[1]" />

        {/* Banner Content */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-blue-400/40 text-white shadow-xl mb-5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs font-bold tracking-wide uppercase">
              DreamSkates Pathways • <span className="text-cyan-300">Level 1 &amp; Level 2</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-[1.05] uppercase italic tracking-tight mb-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
            OUR SKATING <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">PROGRAMS</span>
          </h1>

          <p className="text-slate-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] font-medium">
            From first steps and joyful play-based balance in Level 1 to high-speed agility, reverse strides, and downhill stops in Level 2.
          </p>

          <nav className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-slate-950/85 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full text-slate-200 shadow-xl">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-cyan-400">Programs</span>
          </nav>
        </div>

        {/* Bottom Scallop Wave */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
          <svg className="w-full h-4 sm:h-5 md:h-6 block" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1000 24">
            <defs>
              <pattern id="programs-hub-wave-bottom" width="56" height="24" patternUnits="userSpaceOnUse">
                <path d="M 0 24 H 56 V 4 C 45.8 4, 38.2 20, 28 20 C 17.8 20, 10.2 4, 0 4 Z" fill="#ffffff" />
              </pattern>
            </defs>
            <rect width="100%" height="24" fill="url(#programs-hub-wave-bottom)" />
          </svg>
          <div className="w-full h-1 bg-white" />
        </div>

      </div>

      {/* Programs Overview Section */}
      <ProgramsSection />

      {/* Direct Program Cards */}
      <section className="py-16 container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Level 1 Direct Box */}
          <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between group hover:border-blue-400 transition-all">
            <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
              <img 
                src="/level1-stand-fall.jpg" 
                alt="Level 1 Beginner Skating Singapore" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-sm">
                  Stage 01 · Beginners
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase italic text-slate-900 mb-2">
                  Level 1: Foundation &amp; Play
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-normal">
                  Safe falling, stand up, swizzles, 11-roll, heel brake, scissor roll, scooter turn, A-frame turn, and A-frame stop — taught through fun, engaging games because kids learn best through play.
                </p>
              </div>
              <Link
                href="/programs/level-1"
                className="w-full py-3 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span>Explore Level 1 Curriculum</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Level 2 Direct Box */}
          <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between group hover:border-cyan-400 transition-all">
            <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
              <img 
                src="/level2-crossover-turn.jpg" 
                alt="Level 2 Intermediate Skating Singapore" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-700 text-white shadow-sm">
                  Stage 02 · Intermediate
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase italic text-slate-900 mb-2">
                  Level 2: Agility &amp; Reverse
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-normal">
                  Backward swizzles, backward scootering, backward C-cuts, toe roll glide, one foot glide, T-stop &amp; downhill slope T-stop, spin stop, parallel turn, crossover turn, and stationary crossovers.
                </p>
              </div>
              <Link
                href="/programs/level-2"
                className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span>Explore Level 2 Curriculum</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Demo Booking CTA */}
      <DemoBookingCTA />

    </div>
  );
}
