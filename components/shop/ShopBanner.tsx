"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Sparkles,
  Award
} from "lucide-react";

export default function ShopBanner() {
  return (
    <div className="relative w-full overflow-hidden mt-20 pt-28 pb-32 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-40 font-sans flex items-center justify-center min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] bg-slate-950">
      
      {/* Top Repeating Scalloped Waves */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="shop-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#shop-wave-top)" />
        </svg>
      </div>

      {/* Full-bleed background image with ambient glow */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/6.webp" 
          alt="DreamSkates Academy Singapore Pro Equipment Store"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-[#030611]/95 via-[#030611]/45 to-[#030611]/60" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[340px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none z-[1]" />
      <div className="absolute top-1/4 right-1/4 w-[320px] h-[220px] bg-cyan-400/15 rounded-full blur-3xl pointer-events-none z-[1]" />

      {/* Center Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-5xl flex flex-col items-center">
        
        {/* Eyebrow Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-slate-950/85 backdrop-blur-xl border border-blue-400/40 text-white shadow-2xl mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-xs sm:text-[13px] font-black tracking-wide uppercase">
            Official Academy Store • <span className="text-cyan-300 font-extrabold">NROC Coach Tested Gear</span>
          </span>
        </motion.div>

        {/* Center Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] uppercase italic tracking-tight mb-5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
        >
          PRO INLINE SKATES &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 drop-shadow-[0_2px_14px_rgba(56,189,248,0.5)]">SPEED GEAR</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-200 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed mb-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] font-normal"
        >
          Curated by Singapore&apos;s champion coaching team. From adjustable 4-size kids trainers to 110mm urban speed cruisers and CE-certified protective sets, skate with maximum speed, confidence, and unmatched durability.
        </motion.p>

        {/* Quick Highlights Pill Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-3xl w-full mb-8 text-left"
        >
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl text-slate-200 text-xs font-semibold">
            <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="truncate">Free Courier $80+</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl text-slate-200 text-xs font-semibold">
            <RefreshCw className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">7-Day Size Exchange</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl text-slate-200 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate">Stripe 256-Bit Pay</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl text-slate-200 text-xs font-semibold">
            <Award className="w-4 h-4 text-blue-400 shrink-0" />
            <span className="truncate">Coach Tested Quality</span>
          </div>
        </motion.div>

        {/* Center Breadcrumbs & Quick Link to Admin */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <nav className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-slate-950/85 backdrop-blur-md border border-white/20 px-4 sm:px-5 py-2.5 rounded-full text-slate-200 shadow-xl">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-cyan-400">Pro Skate Shop</span>
          </nav>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-cyan-400/30 px-4 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all"
          >
            <span>Admin Inventory Portal</span>
            <ChevronRight size={13} />
          </Link>
        </motion.div>

      </div>

      {/* Bottom Repeating Scalloped Waves */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="shop-wave-bottom" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 24 H 56 V 4 C 45.8 4, 38.2 20, 28 20 C 17.8 20, 10.2 4, 0 4 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#shop-wave-bottom)" />
        </svg>
        <div className="w-full h-1 bg-white" />
      </div>

    </div>
  );
}
