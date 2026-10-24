"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, ArrowRight } from "lucide-react";

const AboutBanner: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden mt-20 pt-28 pb-32 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-40 font-sans flex items-center justify-center min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] bg-slate-950">
      
      {/* =========================================================================
          TOP REPEATING SCALLOPED WAVES (Transition from white navbar)
          ========================================================================= */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="about-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#about-wave-top)" />
        </svg>
      </div>

      {/* =========================================================================
          FULL-BLEED BACKGROUND IMAGE WITH CLEAR VISIBILITY
          ========================================================================= */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/3.webp" 
          alt="DreamSkates Skating Journey"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Balanced transparent dark gradient so the background photo is clearly visible */}
        <div className="absolute inset-0 bg-black/35 bg-gradient-to-t from-[#030611]/90 via-[#030611]/30 to-[#030611]/50" />
      </div>

      {/* Subtle ambient electric blue glow behind center text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none z-[1]" />

      {/* =========================================================================
          CENTERED HERO CONTENT OVER IMAGE
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl flex flex-col items-center">
        
        {/* Eyebrow Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-blue-400/40 text-white shadow-xl mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-xs font-bold tracking-wide uppercase drop-shadow">
            DreamSkates <span className="text-cyan-300">Academy • Singapore</span>
          </span>
        </motion.div>

        {/* Center Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] uppercase italic tracking-tight mb-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]"
        >
          OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 drop-shadow-[0_2px_14px_rgba(56,189,248,0.5)]">SKATING</span> JOURNEY
        </motion.h1>

        {/* Center Subtitle / Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] font-medium"
        >
          Empowering skaters in Singapore through certified coaching, discipline, 
          and the thrill of mastering the wheels. From beginners to SRSC competitors, 
          we roll together since 2024.
        </motion.p>

        {/* Center Breadcrumbs & Action */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <nav className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-slate-950/80 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full text-slate-200 shadow-xl">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-cyan-400">About Us</span>
          </nav>

          <Link 
            href="/contact" 
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-6 py-2.5 rounded-full transition-all text-xs font-black uppercase tracking-wider shadow-xl shadow-blue-600/35 active:scale-95 border border-cyan-400/40"
          >
            <span>Join The Squad</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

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
            <pattern id="about-wave-bottom" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 24 H 56 V 4 C 45.8 4, 38.2 20, 28 20 C 17.8 20, 10.2 4, 0 4 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#about-wave-bottom)" />
        </svg>
        <div className="w-full h-1 bg-white" />
      </div>

    </div>
  );
};

export default AboutBanner;