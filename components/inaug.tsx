"use client";

import React from "react";
import { Award, Zap, Quote, Star } from "lucide-react";

export default function InaugurationSection() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* --- LEFT SIDE: 3-IMAGE COLLAGE --- */}
          <div className="relative">
            {/* Background Accent */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative grid grid-cols-12 gap-4">
              {/* Main Image (Large) */}
              <div className="col-span-8 relative z-20">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="/4.webp" // Replace with actual photo
                    alt="Dhanush Babu at Rink" 
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              </div>

              {/* Top Right Image */}
              <div className="col-span-4 self-end mb-8 relative z-30">
                <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="/23.webp" // Replace with actual photo
                    alt="Ribbon Cutting" 
                    className="w-full h-[180px] object-cover"
                  />
                </div>
              </div>

              {/* Bottom Right Image (Overlapping) */}
              <div className="col-span-10 col-start-3 -mt-16 relative z-40">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 bg-blue-600/10 z-10"></div>
                  <img 
                    src="/11.webp" // Replace with actual photo
                    alt="Dhanush Babu Skating" 
                    className="w-full h-[220px] object-cover"
                  />
                  {/* Small Caption Overlay */}
                  <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                    Est. 2024 • Singapore
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* --- RIGHT SIDE: TEXT CONTENT --- */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-600 font-black text-sm uppercase tracking-[0.3em]">
                <span className="w-8 h-[2px] bg-blue-600"></span>
                A Historic Milestone
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-[1.1] uppercase italic tracking-tighter">
                Empowering Skaters in <br />
                <span className="text-blue-600">Singapore</span>
              </h2>
            </div>

            <div className="relative">
              <Quote className="absolute -top-4 -left-6 w-12 h-12 text-slate-200 -z-10" />
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-medium">
                Established in 2024, <span className="text-slate-900 font-bold italic">DreamSkates Academy</span> was created with a mission to develop Singapore's next generation of inline skaters through discipline, technique, and outdoor agility.
              </p>
            </div>

            <p className="text-slate-500 text-base leading-relaxed">
              From our campus skate groups at NTU to premier open training grounds at East Coast Park and Bishan, our skaters train toward real benchmarks including local club challenges and the <strong>Singapore Rollersports Championships (SRSC)</strong> Rollercross competitions.
            </p>

            {/* Achievement Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <Award className="text-blue-600 mb-2" size={24} />
                <div className="text-slate-900 font-black text-xl italic uppercase">SRSC Circuit</div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">Rollercross Contender</div>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <Star className="text-blue-600 mb-2" size={24} />
                <div className="text-slate-900 font-black text-xl italic uppercase">Singapore Reg.</div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">UEN: 53497280B</div>
              </div>
            </div>

            {/* Sub-note */}
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex -space-x-2">
                 {[1,2].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                       {i === 1 ? '🇸🇬' : '⚡'}
                    </div>
                 ))}
              </div>
              <p className="text-[11px] font-bold text-blue-800 uppercase tracking-wider">
                Training with ICP & SRF recognized coaching principles
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}