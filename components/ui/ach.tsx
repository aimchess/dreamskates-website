"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ChevronRight, Trophy, Hexagon, Zap, 
  Award, Star, Target, Users, Medal, Crown 
} from "lucide-react";

// --- DATA CONFIGURATION ---
const stats = [
  { label: "Medals & Badges", value: "35+", icon: Medal, color: "text-amber-500" },
  { label: "SRSC Contenders", value: "20+", icon: Award, color: "text-blue-500" },
  { label: "Singapore Hubs", value: "4", icon: Target, color: "text-emerald-500" },
  { label: "Athletes Guided", value: "500+", icon: Users, color: "text-slate-400" },
];

const categories = [
  { 
    title: "SRSC Rollercross", 
    desc: "Our competitive skaters representing DreamSkates at the Singapore Rollersports Championships.",
    count: "Active Squad",
    bg: "bg-blue-600",
    icon: Crown
  },
  { 
    title: "Campus & Youth Clinics", 
    desc: "Leading university campus interest groups (NTU) and youth camps across Singapore.",
    count: "4 Venues",
    bg: "bg-slate-900",
    icon: Trophy
  },
  { 
    title: "Progressive Skills", 
    desc: "From basic safe stops to advanced slalom agility and outdoor park connector cruising.",
    count: "4 Stages",
    bg: "bg-amber-500",
    icon: Star
  }
];

const milestones = [
  { year: "2024", title: "Official Registration", detail: "DreamSkates officially established in Singapore (UEN: 53497280B)." },
  { year: "2024", title: "SRSC Championships", detail: "Students represented DreamSkates Academy in the Singapore Rollersports Championships." },
  { year: "2024", title: "Campus & Parks Hubs", detail: "Established community sessions at NTU Singapore, East Coast Park, and Bishan." },
  { year: "2025", title: "Academy Growth", detail: "Expanded structured 4-stage inline skating syllabus with ICP certified instructors." },
];

export default function Achievements() {
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      
    

      {/* --- 2. ELITE MEDAL TALLY (Stats) --- */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative p-8 rounded-[2.5rem] border-2 border-slate-100 bg-slate-50/50 group hover:border-blue-500/20 transition-all"
              >
                <stat.icon className={`w-10 h-10 ${stat.color} mb-4`} strokeWidth={1.5} />
                <h3 className="text-xl md:text-3xl font-[1000] text-slate-900 tracking-tighter mb-1 leading-none">{stat.value}</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
                <div className="absolute top-4 right-4 w-12 h-12 bg-slate-200/40 skew-x-[-20deg] group-hover:bg-blue-500/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. DOMINANCE CATEGORIES (Cards) --- */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-[1000] text-slate-900 uppercase italic tracking-tighter leading-none">
                Competitive <br /><span className="text-blue-600">Dominance</span>
              </h2>
              <div className="w-24 h-2 bg-blue-600 mt-6 skew-x-[-20deg]" />
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            {categories.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="relative z-10 bg-white p-10 rounded-[2.5rem] border-2 border-slate-200 h-full transition-all duration-500 group-hover:-translate-y-3 group-hover:border-blue-500/30">
                  <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-8 shadow-lg`}><item.icon className="text-white w-7 h-7" /></div>
                  <span className={`inline-block px-4 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest mb-6 ${item.bg}`}>{item.count}</span>
                  <h3 className="text-2xl font-[1000] text-slate-900 uppercase italic mb-4 tracking-tighter">{item.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
                <div className={`absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] ${item.bg} opacity-[0.07] -z-0`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. VICTORY TIMELINE --- */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-[1000] text-slate-900 uppercase italic tracking-tighter mb-4">
              The Victory <span className="text-blue-600">Timeline</span>
            </h2>
            <div className="w-12 h-1 bg-blue-600 mx-auto skew-x-[-20deg]" />
          </div>
          <div className="relative border-l-2 border-slate-100 ml-4 md:ml-0">
            {milestones.map((m, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative pl-10 pb-16 last:pb-0">
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white" />
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                  <span className="text-3xl font-[1000] text-blue-600 italic leading-none">{m.year}</span>
                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic">{m.title}</h4>
                </div>
                <p className="mt-3 text-slate-500 font-medium max-w-2xl leading-relaxed">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. FINAL CTA --- */}
      <section className="py-20 bg-slate-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600 skew-x-[-20deg] translate-x-32 opacity-10" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-[1000] text-white uppercase italic tracking-tighter mb-8 leading-none">
            Ready to become our <br /> <span className="text-blue-500">Next Champion?</span>
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full transition-all text-xs font-black uppercase tracking-widest group">
            Start Your Journey
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}