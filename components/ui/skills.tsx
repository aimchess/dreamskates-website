"use client";

import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Trophy,
  CheckCircle2,
  Star,
  Activity,
  Users,
  Medal,
  Dumbbell
} from 'lucide-react';

export default function SkillOutcomesSection() {
  const outcomes = [
    {
      title: 'Physical Strength',
      description: 'Build core stability and lower body endurance through regular training.',
      icon: <Dumbbell className="w-6 h-6 md:w-8 md:h-8" />,
      color: 'from-blue-600 to-cyan-500',
      iconColor: 'text-blue-600',
      bg: 'bg-blue-50',
      milestones: ['Balance & Posture', 'Muscle Coordination', 'Stamina Building', 'Body Control'],
      improvement: 'Improved cardiovascular health',
    },
    {
      title: 'Technical Mastery',
      description: 'Master the mechanics of speed, edge control, and precision maneuvering.',
      icon: <Zap className="w-6 h-6 md:w-8 md:h-8" />,
      color: 'from-amber-500 to-orange-500',
      iconColor: 'text-amber-600',
      bg: 'bg-amber-50',
      milestones: ['Crossover Turns', 'Speed Control', 'Backward Skating', 'Professional Stride'],
      improvement: 'State-level technical standards',
    },
    {
      title: 'Mental Discipline',
      description: 'Develop the focus and perseverance required for competitive sports.',
      icon: <Activity className="w-6 h-6 md:w-8 md:h-8" />,
      color: 'from-emerald-500 to-teal-500',
      iconColor: 'text-emerald-600',
      bg: 'bg-emerald-50',
      milestones: ['Self-Confidence', 'Focus & Awareness', 'Pressure Handling', 'Goal Setting'],
      improvement: 'Strong character development',
    },
    {
      title: 'Competitive Edge',
      description: 'Elite preparation for district, state, and national level championships.',
      icon: <Trophy className="w-6 h-6 md:w-8 md:h-8" />,
      color: 'from-rose-500 to-red-500',
      iconColor: 'text-rose-600',
      bg: 'bg-rose-50',
      milestones: ['Race Strategies', 'Performance Analysis', 'Elite Conditioning', 'National Readiness'],
      improvement: 'Podium-ready performance',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white font-sans overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* --- CENTERED HEADER --- */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-4 h-4 text-blue-600 fill-blue-600" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-600">Growth Roadmap</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-slate-900 mb-6 uppercase italic tracking-tighter leading-[1.2]">
            Measurable <span className="text-blue-600">Skill Progress</span>
          </h2>
          
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            A structured path from your first roll to national podiums, focusing on physical excellence and mental grit.
          </p>
        </div>

        {/* --- OUTCOMES GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {outcomes.map((outcome, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col h-full"
            >
              {/* Icon */}
              <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${outcome.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-100 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                {outcome.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-black text-slate-900 mb-3 uppercase italic leading-tight">
                {outcome.title}
              </h3>
              <p className="text-slate-500 mb-6 text-sm font-bold leading-relaxed">
                {outcome.description}
              </p>

              {/* Milestones */}
              <div className="space-y-3 mb-8 flex-grow">
                {outcome.milestones.map((milestone, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${outcome.iconColor}`} />
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{milestone}</span>
                  </div>
                ))}
              </div>

              {/* Improvement Footer */}
              <div className={`pt-4 border-t border-slate-50 mt-auto`}>
                <p className={`text-[10px] font-black uppercase tracking-widest ${outcome.iconColor}`}>
                  {outcome.improvement}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* --- STATS BANNER: High Contrast & Simple --- */}
        <div className="bg-slate-950 rounded-[2.5rem] p-10 md:p-14 text-white relative overflow-hidden group">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-12 translate-x-20 pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10 text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-2">
                <Users className="text-blue-500 w-6 h-6" />
              </div>
              <p className="text-4xl md:text-5xl font-black italic">5,000+</p>
              <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-[10px]">Skaters Trained</p>
              <p className="text-slate-500 text-xs font-medium">Since Academy Foundation</p>
            </div>

            <div className="space-y-2 border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0">
              <div className="flex justify-center mb-2">
                <Medal className="text-amber-500 w-6 h-6" />
              </div>
              <p className="text-4xl md:text-5xl font-black italic">7 Years</p>
              <p className="text-amber-500 font-bold uppercase tracking-[0.2em] text-[10px]">State Representation</p>
              <p className="text-slate-500 text-xs font-medium">Expert Coaching Pedigree</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-center mb-2">
                <Trophy className="text-emerald-500 w-6 h-6" />
              </div>
              <p className="text-4xl md:text-5xl font-black italic">100%</p>
              <p className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-[10px]">Safety Commitment</p>
              <p className="text-slate-500 text-xs font-medium">Zero-Injury Training Culture</p>
            </div>
          </div>
        </div>

        {/* --- FOOTER CALLOUT --- */}
        <div className="mt-12 text-center">
           <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
             *Data based on student progress records from DreamSkates Academy Singapore (Est. 2024)
           </p>
        </div>
      </div>
    </section>
  );
}