"use client";

import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUsSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Left column: 1, 3, 5 (matching reference design)
  const leftCards = [
    {
      number: 1,
      badgeBg: 'bg-[#00a6ff]',
      tabBg: 'bg-[#d8f3ff]',
      title: 'ICP & SRF Certified Coaching',
      description: 'Expert instruction by certified coaches following Singapore Rollersports Federation and international ICP safety standards.',
    },
    {
      number: 3,
      badgeBg: 'bg-[#ff5b79]',
      tabBg: 'bg-[#ffe2e6]',
      title: '4-Stage Progressive Curriculum',
      description: 'Structured step-by-step syllabus taking learners from zero-balance to graceful power strides and parallel carving.',
    },
    {
      number: 5,
      badgeBg: 'bg-[#00a6ff]',
      tabBg: 'bg-[#d8f3ff]',
      title: 'Zero-Fall-Fear Safety Protocol',
      description: 'Full protective gear protocols, safe falling drills, and small coach-to-student ratios ensure fearless confidence.',
    },
  ];

  // Right column: 2, 4, 6 (matching reference design)
  const rightCards = [
    {
      number: 2,
      badgeBg: 'bg-[#ff5b79]',
      tabBg: 'bg-[#ffe2e6]',
      title: 'Precision Stride Mechanics',
      description: 'Strong foundational training in edge control, stride posture, cornering balance, and power braking.',
    },
    {
      number: 4,
      badgeBg: 'bg-[#00a6ff]',
      tabBg: 'bg-[#d8f3ff]',
      title: 'SRSC Competitive Circuit Prep',
      description: 'Specialized race conditioning for Singapore Rollersports Championships and competitive rollercross circuits.',
    },
    {
      number: 6,
      badgeBg: 'bg-[#ff5b79]',
      tabBg: 'bg-[#ffe2e6]',
      title: 'Premier Islandwide Hubs',
      description: 'Convenient weekend and weekday training grounds at East Coast Park, Bishan, Clementi, and Jurong Lake.',
    },
  ];

  return (
    <section id="why-choose" className="py-16 md:py-24 px-4 relative overflow-hidden bg-white font-sans border-b border-slate-100">
      
      {/* Background Soft Tech Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#2563eb_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Headline */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[10px] md:text-xs mb-2.5 block">
            Our Excellence
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
            Why Choose <span className="text-blue-600">DreamSkates?</span>
          </h2>
          <div className="w-16 md:w-20 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-3.5 rounded-full" />
        </div>

        {/* 3-Column Grid: Left (1,3,5) | Center (1.png Pro Skate) | Right (2,4,6) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
          
          {/* MOBILE: Center image moves to top */}
          <div className={`lg:hidden relative flex justify-center mb-6 transition-all duration-1000 ${isMounted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            <div className="relative w-full max-w-[340px] rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-slate-950">
              <img 
                src="/1.png" 
                alt="DreamSkates Academy Pro Inline Skate" 
                className="w-full h-auto object-cover" 
              />
            </div>
          </div>

          {/* LEFT COLUMN: Cards 1, 3, 5 */}
          <div className="space-y-4 sm:space-y-5 order-2 lg:order-1">
            {leftCards.map((item, idx) => (
              <NumberedCard key={idx} item={item} isMounted={isMounted} delay={idx * 100} />
            ))}
          </div>

          {/* DESKTOP CENTER IMAGE: 1.png (Pro Inline Skate Showcase) */}
          <div className={`hidden lg:flex relative justify-center items-center order-2 transition-all duration-1000 delay-200 ${isMounted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            <div className="relative w-full max-w-[420px] xl:max-w-[460px] group">
              
              {/* Ambient Blue Radial Glow Behind Skate */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/25 via-cyan-400/20 to-indigo-600/10 rounded-[3rem] blur-2xl pointer-events-none -z-10" />

              {/* Showcase Container */}
              <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl shadow-blue-900/15 bg-slate-950 transition-all duration-500 group-hover:scale-[1.02]">
                <img 
                  src="/1.png" 
                  alt="DreamSkates Pro Inline Skate" 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
                />
             
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Cards 2, 4, 6 */}
          <div className="space-y-4 sm:space-y-5 order-3">
            {rightCards.map((item, idx) => (
              <NumberedCard key={idx} item={item} isMounted={isMounted} delay={(idx + 3) * 100} />
            ))}
          </div>

        </div>

        {/* Bottom Social Proof Bar */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-slate-100 flex flex-wrap justify-center gap-6 md:gap-10 opacity-70">
           {['Certified ICP Instructors', 'Singapore Rollersports Federation Aligned', '100% Safety Pad Protocol', 'East Coast & Bishan Hubs'].map((text, i) => (
             <div key={i} className="flex items-center gap-2 font-bold text-slate-600 uppercase tracking-widest text-[9px] md:text-[10px]">
               <CheckCircle2 size={14} className="text-blue-600" /> {text}
             </div>
           ))}
        </div>

      </div>

    </section>
  );
}

// Reusable card matching reference design with offset pastel backing tab & bold circle number
function NumberedCard({ item, isMounted, delay }: { item: any; isMounted: boolean; delay: number }) {
  return (
    <div 
      className={`relative group transition-all duration-700 ease-out ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Offset pastel backing tab on the left edge (matching reference design) */}
      <div 
        className={`absolute top-2.5 bottom-2.5 -left-1.5 w-6 rounded-l-2xl ${item.tabBg} -z-0 transition-transform duration-300 group-hover:-translate-x-1`} 
      />

      {/* Main White Card Container */}
      <div className="relative z-10 p-4 sm:p-5 rounded-3xl bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] group-hover:shadow-xl group-hover:border-slate-200 transition-all duration-300 flex items-center gap-3.5 sm:gap-4.5">
        
        {/* Bold Circle Number Badge (1, 3, 5 or 2, 4, 6) */}
        <div 
          className={`w-12 h-12 sm:w-14 sm:h-14 md:w-15 md:h-15 rounded-full ${item.badgeBg} text-white flex items-center justify-center font-black text-xl sm:text-2xl shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300`}
        >
          {item.number}
        </div>

        {/* Card Text Content */}
        <div className="space-y-0.5 min-w-0">
          <h4 className="text-sm sm:text-base md:text-[17px] font-black text-slate-900 tracking-tight leading-snug">
            {item.title}
          </h4>
          <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-medium">
            {item.description}
          </p>
        </div>

      </div>
    </div>
  );
}