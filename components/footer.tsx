"use client";

import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Zap
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemoModal } from "@/context/DemoContext";

// Facebook Icon SVG
function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

// Instagram Icon SVG
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  const { openDemoModal } = useDemoModal();

  // Do not render website marketing footer on Admin Control Center
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative bg-[#0c1527] text-white font-sans overflow-hidden pt-10 sm:pt-14 md:pt-16">
      
      {/* =========================================================================
          TOP REPEATING SCALLOPED WAVES (Matching Hero Section)
          ========================================================================= */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
        {/* Continuous repeating sine/scallop wave transitioning from white section above */}
        <svg 
          className="w-full h-4 sm:h-5 md:h-6 block" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 24"
        >
          <defs>
            <pattern id="footer-scallop-wave-top" width="56" height="24" patternUnits="userSpaceOnUse">
              <path 
                d="M 0 0 H 56 V 20 C 45.8 20, 38.2 4, 28 4 C 17.8 4, 10.2 20, 0 20 Z" 
                fill="#ffffff" 
              />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#footer-scallop-wave-top)" />
        </svg>
      </div>

      {/* =========================================================================
          SKATES-SPECIFIC PLAYFUL DOODLES & ILLUSTRATIONS
          ========================================================================= */}

      {/* -------------------------------------------------------------------------
          1. TOP-LEFT: PRO INLINE SKATE WHEEL, BEARING & SLALOM CONES
          ------------------------------------------------------------------------- */}
      <div className="absolute top-12 sm:top-14 left-4 sm:left-8 md:left-14 pointer-events-none select-none z-10 hidden sm:block">
        <div className="relative">
          
          {/* 3D Inline Speed Wheel with Spokes & Bearings */}
          <svg width="86" height="74" viewBox="0 0 86 74" fill="none" className="transform -rotate-12 drop-shadow-xl">
            {/* Speed motion streaks behind wheel */}
            <path d="M6 24 C14 20 22 24 28 20" stroke="#00c6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            <path d="M4 36 C12 32 20 36 26 32" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M8 48 C16 44 24 48 30 44" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

            {/* Outer High-Rebound Urethane Tire */}
            <circle cx="50" cy="36" r="28" fill="url(#wheelTireGrad)" stroke="#38bdf8" strokeWidth="1.5" />
            {/* Inner Rim Edge */}
            <circle cx="50" cy="36" r="21" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" />
            
            {/* 5-Spoke Core */}
            <path d="M50 18 L50 36 M50 36 L66 25 M50 36 L60 52 M50 36 L40 52 M50 36 L34 25" stroke="#93c5fd" strokeWidth="3.5" strokeLinecap="round" />
            
            {/* Chrome 608RS Precision Bearing Hub */}
            <circle cx="50" cy="36" r="10" fill="url(#bearingGrad)" stroke="#facc15" strokeWidth="2" />
            {/* Axle Core */}
            <circle cx="50" cy="36" r="4.5" fill="#0f172a" />
            <circle cx="48.5" cy="34.5" r="1.5" fill="#ffffff" />

            <defs>
              <linearGradient id="wheelTireGrad" x1="22" y1="8" x2="78" y2="64">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="45%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="bearingGrad" x1="40" y1="26" x2="60" y2="46">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>
          </svg>

          {/* Slalom Training Cones (Classic Freestyle Skate Cones) */}
          <div className="absolute -bottom-3 left-14 flex items-end gap-1.5 opacity-90">
            {/* Cone 1 (Orange/White) */}
            <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
              <path d="M11 2 L2 22 L20 22 Z" fill="#f97316" stroke="#ea580c" strokeWidth="1" />
              <path d="M7 13 L15 13 L17 18 L5 18 Z" fill="#ffffff" />
              <rect x="0" y="22" width="22" height="4" rx="1.5" fill="#ea580c" />
              <circle cx="11" cy="4" r="1.5" fill="#fef08a" />
            </svg>
            {/* Cone 2 (Yellow/Cyan) */}
            <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
              <path d="M9 2 L2 18 L16 18 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
              <path d="M6 10 L12 10 L14 14 L4 14 Z" fill="#38bdf8" />
              <rect x="0" y="18" width="18" height="4" rx="1.5" fill="#ca8a04" />
            </svg>
          </div>

          {/* Sparkles & Speed Stars */}
          <span className="absolute -top-2 left-18 text-yellow-300 text-xs font-bold animate-pulse">✦</span>
          <span className="absolute top-12 -left-2 text-cyan-300 text-[10px] animate-pulse">⋆</span>
        </div>
      </div>

      {/* -------------------------------------------------------------------------
          2. TOP-RIGHT: TURBO SPEED INLINE SKATE LAUNCHING WITH CARVING VAPOR TRAIL
             (Replaces space rocket with an energetic, skate-specific speed icon)
          ------------------------------------------------------------------------- */}
      <div className="absolute top-10 sm:top-12 right-6 md:right-16 pointer-events-none select-none z-10 hidden md:block">
        <div className="relative">
          
          {/* Turbo Speed Inline Skate Launching Upwards */}
          <svg width="78" height="88" viewBox="0 0 78 88" fill="none" className="transform rotate-[18deg] drop-shadow-[0_15px_25px_rgba(37,99,235,0.4)]">
            
            {/* Speed Exhaust Thruster Flames Behind Heel */}
            <path d="M18 68 Q10 84 8 88 Q16 80 22 72 Z" fill="#ff5b79" />
            <path d="M22 66 Q14 80 12 84 Q18 76 25 70 Z" fill="#fbbf24" />
            <path d="M25 64 Q20 74 18 78 Q22 72 27 68 Z" fill="#38bdf8" />

            {/* Skate Boot Upper (High-Top Aerodynamic Pro Boot) */}
            <path 
              d="M30 14 C36 12 46 16 48 24 L52 42 C56 46 68 52 70 58 C72 64 68 68 56 68 L28 68 C22 68 20 62 20 50 L22 28 C22 18 24 16 30 14 Z" 
              fill="url(#bootGrad)" 
              stroke="#ffffff" 
              strokeWidth="2" 
            />

            {/* Pro Ankle Cuff & Fastening Straps */}
            <path d="M26 26 C34 24 44 26 46 32" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <path d="M25 38 C35 36 48 38 52 44" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
            {/* Lacing details */}
            <circle cx="36" cy="32" r="1.5" fill="#ffffff" />
            <circle cx="40" cy="40" r="1.5" fill="#ffffff" />
            <circle cx="48" cy="48" r="1.5" fill="#ffffff" />

            {/* Aluminum Wheel Frame Underneath */}
            <rect x="18" y="66" width="52" height="7" rx="3.5" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />

            {/* 4 Speed Inline Wheels with High-Speed Glowing Hubs */}
            {/* Wheel 1 (Front) */}
            <circle cx="64" cy="74" r="8" fill="url(#wheelColorGrad)" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="64" cy="74" r="3.5" fill="#facc15" />
            {/* Wheel 2 */}
            <circle cx="50" cy="74" r="8" fill="url(#wheelColorGrad)" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="50" cy="74" r="3.5" fill="#facc15" />
            {/* Wheel 3 */}
            <circle cx="36" cy="74" r="8" fill="url(#wheelColorGrad)" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="36" cy="74" r="3.5" fill="#facc15" />
            {/* Wheel 4 (Back) */}
            <circle cx="22" cy="74" r="8" fill="url(#wheelColorGrad)" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="22" cy="74" r="3.5" fill="#facc15" />

            {/* Wing / Speed Trail on the boot */}
            <path d="M26 34 L12 28 L24 44 Z" fill="#38bdf8" opacity="0.9" stroke="#ffffff" strokeWidth="1" />

            <defs>
              <linearGradient id="bootGrad" x1="20" y1="14" x2="72" y2="68">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="60%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="wheelColorGrad" x1="16" y1="66" x2="32" y2="82">
                <stop offset="0%" stopColor="#00f2fe" />
                <stop offset="100%" stopColor="#4facfe" />
              </linearGradient>
            </defs>
          </svg>

          {/* S-Carve Wheel Glide Trail (Smooth Double Dotted Skater Carve Track) */}
          <svg width="80" height="250" viewBox="0 0 80 250" fill="none" className="absolute top-20 right-4 opacity-50">
            {/* Track Line 1 */}
            <path
              d="M32 0 C50 40 65 85 45 135 C25 185 55 210 35 250"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
            {/* Track Line 2 (Dual Wheel Carve) */}
            <path
              d="M38 4 C56 44 71 89 51 139 C31 189 61 214 41 250"
              stroke="#facc15"
              strokeWidth="1.5"
              strokeDasharray="2 6"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>

          {/* Floating Speed Sparkles */}
          <span className="absolute -top-3 left-6 text-cyan-300 text-xs font-bold animate-pulse">✦</span>
          <span className="absolute top-6 -left-4 text-yellow-300 text-sm font-bold">⚡</span>
        </div>
      </div>

      {/* =========================================================================
          MAIN FOOTER CONTENT CONTAINER (4-COLUMN RESPONSIVE GRID)
          ========================================================================= */}
      <div className="relative z-10 container mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-14 sm:pb-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* -------------------------------------------------------------------
              COLUMN 1: BRAND LOGO CARD, BIO & CONTACT PILLS (4 COLS)
              ------------------------------------------------------------------- */}
          <div className="lg:col-span-4 space-y-5">
            
            {/* White Rounded Brand Logo Card (Matching reference design) */}
            <div className="inline-block bg-white p-3 sm:p-3.5 rounded-2xl shadow-xl border border-slate-200/60 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3">
                <img
                  src="/dreamskates-neon-logo.jpg"
                  alt="DreamSkates Academy Singapore"
                  className="h-10 sm:h-11 w-10 sm:w-11 object-cover rounded-full bg-black border border-cyan-400/30"
                />
                <div>
                  <h3 className="font-black text-slate-900 tracking-tight text-base sm:text-lg leading-none">
                    DREAMSKATES
                  </h3>
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block mt-0.5">
                    Academy · Singapore
                  </span>
                </div>
              </div>
            </div>

            {/* Short Academy Bio */}
            <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed font-normal max-w-sm">
              Your premier inline skating &amp; roller sports academy in Singapore. Certified NROC &amp; SRF coaching, structured 4-stage progression, and zero-fall-fear safety for kids, teens, and adults.
            </p>

            {/* Contact Details with Circular Icon Badges (Matching reference) */}
            <div className="space-y-3 pt-1">
              
              {/* Phone */}
              <a 
                href="tel:+6588549745" 
                className="flex items-center gap-3 group text-slate-200 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-slate-800/90 border border-slate-700/70 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all shrink-0">
                  <Phone size={14} />
                </div>
                <span className="text-xs sm:text-[13px] font-bold tracking-wide">
                  +65 8854 9745
                </span>
              </a>

              {/* Email */}
              <a 
                href="mailto:dreamskatesacademy@gmail.com" 
                className="flex items-center gap-3 group text-slate-200 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-slate-800/90 border border-slate-700/70 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all shrink-0">
                  <Mail size={14} />
                </div>
                <span className="text-xs sm:text-[13px] font-bold truncate tracking-wide">
                  dreamskatesacademy@gmail.com
                </span>
              </a>

              {/* Address / Islandwide Hubs */}
              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-8 h-8 rounded-full bg-slate-800/90 border border-slate-700/70 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <MapPin size={14} />
                </div>
                <p className="text-xs sm:text-[12.5px] leading-snug font-medium text-slate-300">
                  Jurong Lake Gardens, Singapore
                </p>
              </div>

            </div>

          </div>

          {/* -------------------------------------------------------------------
              COLUMN 2: VENUE & CELEBRATIONS / PROGRAMS (2.5 COLS)
              ------------------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-white">
              Programs &amp; Hubs
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>About DreamSkates</span>
                </Link>
              </li>
              <li>
                <Link href="/programs/level-1" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Level 1: Foundation &amp; Play</span>
                </Link>
              </li>
              <li>
                <Link href="/programs/level-2" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Level 2: Agility &amp; Maneuvers</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Dream Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/#why-choose" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Why Choose Us</span>
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Skater Insights &amp; Blogs</span>
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                  <span className="text-cyan-300 font-bold">Pro Skate Shop</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* -------------------------------------------------------------------
              COLUMN 3: RATES & INFORMATION (2.5 COLS)
              ------------------------------------------------------------------- */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-white">
              Rates &amp; Information
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              <li>
                <Link href="/pricing" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span>Packages &amp; Pricing</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={openDemoModal}
                  className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer text-left font-medium flex items-center gap-1.5 group"
                >
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span className="text-cyan-300 font-bold">Book Trial Class (1hr • S$40)</span>
                </button>
              </li>
              <li>
                <Link href="/quick-pay" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span className="text-emerald-400 font-bold">Quick Pay (Stripe Portal)</span>
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span>Frequently Asked Questions</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span>Contact Coaching Team</span>
                </Link>
              </li>
              <li>
                <Link href="/#why-choose" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span>Safety &amp; Gear Protocol</span>
                </Link>
              </li>
              <li>
                <Link href="/programs/level-1" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  <span>Level 1 &amp; 2 Programs</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <ChevronRight size={13} className="text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                  <span className="text-[11px] uppercase tracking-wider text-slate-400">Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* -------------------------------------------------------------------
              COLUMN 4: FOLLOW US & OPERATING HOURS (3 COLS)
              ------------------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Title with Blue Underline Pill (Matching reference) */}
            <div>
              <h4 className="text-sm font-black uppercase tracking-wider text-white">
                Follow Us
              </h4>
              <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mt-1.5" />
            </div>

            {/* Social Buttons Row (Facebook Blue, Instagram Gradient, WhatsApp Green) */}
            <div className="flex items-center gap-3 pt-1">
              
              {/* Facebook Button */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <FacebookIcon className="w-5 h-5 fill-white" />
              </a>

              {/* Instagram Button */}
              <a
                href="https://www.instagram.com/dreamskatesacademy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <InstagramIcon className="w-5 h-5 fill-white" />
              </a>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
              </a>

            </div>

            {/* Training Schedule / Horaris (Matching reference) */}
            <div className="pt-2 space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 text-slate-200 font-bold mb-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-white font-extrabold text-xs uppercase tracking-wider">
                  Training Hours:
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">
                <strong className="text-slate-100 font-bold">Weekend Batches:</strong> Sat &amp; Sun: 8:00 AM – 7:30 PM
              </p>
              <p className="text-[11px] leading-relaxed text-slate-300">
                <strong className="text-slate-100 font-bold">Weekday Batches:</strong> Tue – Fri: 4:30 PM – 8:30 PM
              </p>
              <p className="text-[10px] text-slate-400 italic">
                (Pre-booking required for trial classes)
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* =========================================================================
          BOTTOM COPYRIGHT BAR WITH SKATER MASCOT & WHATSAPP PILL BUTTON
          ========================================================================= */}
      <div className="relative border-t border-slate-800/80 bg-[#09101f]">
        
        {/* --- CUTE SKATER DINO/MASCOT SITTING ON DIVIDER WITH HELMET & ROLLER SKATES --- */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none">
          <svg width="74" height="44" viewBox="0 0 74 44" fill="none" className="drop-shadow-lg">
            
            {/* Inline Skating Helmet (Blue Aerodynamic Pro Helmet) */}
            <path d="M30 6 C30 2 48 2 54 8 C57 11 58 15 56 18 L32 18 C30 14 30 10 30 6 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1" />
            <path d="M34 10 L52 10" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="53" cy="12" r="1.5" fill="#facc15" />

            {/* Dinosaur Spikes along the back */}
            <polygon points="14,24 18,18 22,24" fill="#eab308" />
            <polygon points="23,22 27,16 31,22" fill="#eab308" />

            {/* Mascot Head & Body */}
            <path d="M12 30 C12 21 22 17 38 17 C49 17 55 21 60 27 C64 33 60 39 50 39 L18 39 C13 39 12 35 12 30 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            
            {/* Protective Elbow Pad */}
            <circle cx="28" cy="28" r="3.5" fill="#1e293b" stroke="#f97316" strokeWidth="1" />

            {/* Big Googly Eye with Cute Wink */}
            <circle cx="46" cy="23" r="5.5" fill="#ffffff" stroke="#15803d" strokeWidth="1" />
            <circle cx="47.5" cy="23" r="2.5" fill="#0f172a" />
            <circle cx="48.5" cy="22" r="1" fill="#ffffff" />
            
            {/* Cheerful Grin */}
            <path d="M44 31 Q50 35 56 30" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />

            {/* Yellow Belly */}
            <ellipse cx="32" cy="33" rx="11" ry="5" fill="#fef08a" />

            {/* 4 Speed Rollerblade Wheels under his paws */}
            <circle cx="20" cy="40" r="3" fill="#ef4444" stroke="#ffffff" strokeWidth="0.8" />
            <circle cx="28" cy="40" r="3" fill="#3b82f6" stroke="#ffffff" strokeWidth="0.8" />
            <circle cx="36" cy="40" r="3" fill="#eab308" stroke="#ffffff" strokeWidth="0.8" />
            <circle cx="44" cy="40" r="3" fill="#06b6d4" stroke="#ffffff" strokeWidth="0.8" />
            {/* Wheel axle sparks */}
            <circle cx="20" cy="40" r="1" fill="#ffffff" />
            <circle cx="28" cy="40" r="1" fill="#ffffff" />
            <circle cx="36" cy="40" r="1" fill="#ffffff" />
            <circle cx="44" cy="40" r="1" fill="#ffffff" />
          </svg>
        </div>

        <div className="container mx-auto px-4 sm:px-8 lg:px-12 py-5 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left: Twin-Wheel Carving Skid Trail + Copyright */}
            <div className="flex items-center gap-3 text-center md:text-left">
              {/* Inline Skate Dual Carve Skid Mark */}
              <svg width="44" height="18" viewBox="0 0 44 18" fill="none" className="shrink-0 hidden sm:block">
                <path d="M2 7 C10 1 18 13 26 7 C34 1 42 13 44 7" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 11 C12 5 20 17 28 11 C36 5 44 17 46 11" stroke="#facc15" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
              </svg>
              <p className="text-slate-400 text-[11px] sm:text-xs font-medium">
                © {new Date().getFullYear()} <strong className="text-slate-200">DreamSkates Academy</strong> Singapore (UEN: 53497280B). All rights reserved.
              </p>
            </div>

            {/* Right: Legal Links + Lime-Green WhatsApp Pill Button */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 w-full sm:w-auto">
              <div className="flex items-center gap-4">
                <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors text-xs font-medium">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-slate-400 hover:text-white transition-colors text-xs font-medium">
                  Terms of Use &amp; Rules
                </Link>
              </div>

              {/* Lime-Green WhatsApp Pill Button (Exact match from reference) */}
              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#94d82d] hover:bg-[#83c422] text-slate-950 font-black text-xs px-4 py-2 rounded-full shadow-lg shadow-lime-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

      </div>

    </footer>
  );
}