"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const PricingBanner: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden mt-20 pt-24 pb-28 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36 font-sans flex items-center justify-center min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] bg-slate-950">
      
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
            <pattern id="pricing-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#pricing-wave-top)" />
        </svg>
      </div>

      {/* =========================================================================
          FULL-BLEED BACKGROUND IMAGE WITH CLEAR VISIBILITY
          ========================================================================= */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/pricing-cover.jpg" 
          alt="DreamSkates Pricing & Packages"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-[#030611]/95 via-[#030611]/40 to-[#030611]/60" />
      </div>

      {/* Subtle ambient electric blue glow behind center text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none z-[1]" />

      {/* =========================================================================
          CENTERED HERO CONTENT OVER IMAGE
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl flex flex-col items-center">
        
        {/* Center Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] uppercase italic tracking-tight mb-4 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]"
        >
          ACADEMY <span className="inline-block pr-2 sm:pr-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 drop-shadow-[0_2px_14px_rgba(56,189,248,0.5)]">PRICING</span>
        </motion.h1>

        {/* Center Subtitle / Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] font-medium"
        >
          Competitive lesson fees with no hidden charges. Group and private lessons available.
        </motion.p>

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
            <pattern id="pricing-wave-bottom" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 24 H 56 V 4 C 45.8 4, 38.2 20, 28 20 C 17.8 20, 10.2 4, 0 4 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#pricing-wave-bottom)" />
        </svg>
      </div>

    </div>
  );
};

export default PricingBanner;
