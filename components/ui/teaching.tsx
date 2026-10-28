"use client";

import React from 'react';
import { 
  Heart, 
  Dumbbell, 
  Target, 
  Shield, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Medal
} from 'lucide-react';

const coreValues = [
  {
    title: "Building Strength",
    desc: "Skating is a full-body journey that develops core stability and cardiovascular health.",
    icon: <Dumbbell className="text-blue-600" />,
    color: "bg-blue-50"
  },
  {
    title: "Mental Focus",
    desc: "Every stride requires concentration. We teach students to sharpen their focus and discipline.",
    icon: <Target className="text-emerald-600" />,
    color: "bg-emerald-50"
  },
  {
    title: "Unshakable Confidence",
    desc: "Overcoming the fear of falling is the first step. Our students learn to trust their potential.",
    icon: <Zap className="text-amber-600" />,
    color: "bg-amber-50"
  },
  {
    title: "Character & Grit",
    desc: "We develop athletes who understand that every challenge is an opportunity to grow.",
    icon: <Shield className="text-purple-600" />,
    color: "bg-purple-50"
  }
];

export default function MissionSection() {
  return (
    <section className="py-24 bg-slate-50 font-sans overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        
        {/* --- TOP SECTION: MISSION & HERO IMAGE --- */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          
          {/* Left: Text Content */}
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm">
              <Heart className="w-4 h-4 text-blue-600 fill-blue-600" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-700">Our Shared Mission</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[0.95] uppercase italic tracking-tighter">
              More Than <br />
              <span className="text-blue-600">A Sport —</span> <br />
              A Journey.
            </h2>

            <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
              At DreamSkates Academy Singapore, we help every student fall in love with the glide while achieving their absolute full potential through certified mentorship.
            </p>

            <button className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-blue-600 transition-all duration-300">
              Explore Our Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Stylized Image with Stats Overlay */}
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="/4.webp" 
                alt="Skater in action" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>

           
          </div>
        </div>

        {/* --- MIDDLE SECTION: CORE VALUES GRID --- */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-32">
          {coreValues.map((value, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-[2.5rem] bg-white border border-slate-200 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100/50"
            >
              <div className={`w-14 h-14 ${value.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                {React.cloneElement(value.icon as React.ReactElement, { size: 28, strokeWidth: 2.5 })}
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase italic mb-4 tracking-tight">
                {value.title}
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>

        {/* --- BOTTOM SECTION: THE PROMISE --- */}
        <div className="relative rounded-[4rem] bg-slate-900 overflow-hidden">
          {/* Background Decorative Image */}
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-100 hover:grayscale-0 transition-all duration-1000 hidden lg:block">
             <img 
              src="/52.webp" 
              className="w-full h-full object-cover" 
              alt="Coaching"
            />
          </div>

          <div className="relative z-10 p-12 md:p-20 lg:w-2/3">
            <div className="flex items-center gap-3 mb-6">
              <Medal className="text-blue-500" size={32} />
              <h3 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
                The <span className="text-blue-500">Professional</span> Difference
              </h3>
            </div>
            
            <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-xl">
              Whether your goal is fitness, building confidence, or competing in the Singapore Rollersports Championships, we provide the structured environment to get you there.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-5 rounded-3xl group hover:bg-white/10 transition-colors">
                <CheckCircle2 className="text-blue-500" size={24} />
                <span className="text-white font-bold text-sm uppercase tracking-[0.15em]">NROC & SRF Certified Coaching</span>
              </div>
              <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-5 rounded-3xl group hover:bg-white/10 transition-colors">
                <CheckCircle2 className="text-blue-500" size={24} />
                <span className="text-white font-bold text-sm uppercase tracking-[0.15em]">Elite Safety Protocols</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}