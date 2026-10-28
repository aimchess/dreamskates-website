"use client";

import React from 'react';
import { Trophy, Zap, Medal, Star, CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          {/* --- Left Column: Images Composition --- */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full max-w-[500px] mx-auto lg:mx-0 h-[400px] sm:h-[500px]">
              
              {/* Decorative Background Element (Speed Grid) */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-50 rounded-full -z-10 blur-2xl" />
              
              {/* Image 1: Primary (Action Shot) */}
              <div className="absolute top-0 left-0 w-[85%] h-[75%] z-10 transition-transform duration-500 hover:scale-[1.02]">
                <img 
                  src="/4.webp" 
                  alt="Skaters practicing at DreamSkates Academy Singapore"
                  className="w-full h-full object-cover rounded-[2rem] shadow-2xl border-4 border-white"
                />
              </div>

              {/* Image 2: Secondary (Focus Shot) */}
              <div className="absolute bottom-0 right-0 w-[65%] h-[55%] z-20">
                <div className="w-full h-full p-2 bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
                  <img 
                    src="/31.webp" 
                    alt="Close up of skating technique"
                    className="w-full h-full object-cover rounded-[1.5rem]"
                  />
                </div>
              </div>

              
            </div>
          </div>

          {/* --- Right Column: Text Content --- */}
          <div className="w-full lg:w-1/2 space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                <Star className="w-3 h-3 text-blue-600 fill-blue-600" />
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">
                  Professional Training in Singapore
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight uppercase italic tracking-tighter">
                Discover the Joy of <br />
                <span className="text-blue-600">Skating Excellence</span>
              </h2>

              <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed max-w-xl">
                Founded in 2024, <span className="text-slate-900 font-bold">DreamSkates Academy</span> is 
                dedicated to building confidence, technique, and athleticism on wheels across Singapore. 
                Our academy is a journey that nurtures physical coordination, balance, and outdoor joy.
              </p>
            </div>

            {/* Quick Benefits List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Structured Curriculum",
                "NROC & SRF Certified Coaches",
                "Safety-First Approach",
                "Personalized Attention"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">{item}</span>
                </div>
              ))}
            </div>

            {/* Founder Card (Compact & Modern) */}
            <div className="relative p-5 rounded-[2rem] bg-slate-950 text-white flex items-center gap-5 overflow-hidden group">
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-24 h-full bg-blue-600/10 skew-x-12 translate-x-8" />
              
              <div className="relative z-10 shrink-0">
                <img 
                  src="/dreamskate-logo.png" 
                  alt="DreamSkates Academy Singapore"
                  className="w-16 h-16 rounded-2xl object-cover bg-black p-1 border-2 border-blue-500/30 shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 bg-blue-600 p-1 rounded-md">
                  <Trophy size={10} className="text-white" />
                </div>
              </div>

              <div className="relative z-10">
                <h4 className="text-xl font-black uppercase italic leading-none mb-1">
                  DreamSkates Academy
                </h4>
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                  Inline Skating School • Singapore
                </p>
                <div className="flex items-center gap-4 text-white/50 text-[10px] font-bold uppercase">
                  <span>EST. 2024</span>
                  <div className="w-1 h-1 bg-white/20 rounded-full" />
                  <span>UEN: 53497280B</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;