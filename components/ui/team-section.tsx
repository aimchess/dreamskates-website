"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Trophy, Medal, Zap, Target, Star, Quote, Award, Flag } from "lucide-react"

export default function TeamSection() {
  // Comprehensive list from the provided achievement data
  // Comprehensive list for DreamSkates Academy Singapore
  const achievements = [
    "Singapore Rollersports Championships (SRSC) Rollercross Preparation",
    "ICP International Certified Coaching Standard",
    "Singapore Rollersports Federation (SRF) Recognized Principles",
    "Comprehensive 100% Protective Gear & Safe Fall Training",
    "Campus & Community Skate Group Mentorship (NTU Singapore)",
    "Islandwide Outdoor Clinics: East Coast Park, Bishan, Clementi & Jurong",
    "Progressive 4-Stage Syllabus from Beginner to Competitive",
    "Over 500+ Students Guided with Zero Injury Protocol",
    "Structured 1:1 and Small Group Interactive Workshops"
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* TOP SECTION: Split Layout (Image vs Bio) */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* LEFT: Image (Takes up 5 columns) */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Main Profile Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-slate-50 aspect-[4/5] bg-slate-900">
                 <Image 
                  src="/207.jpeg" 
                  alt="DreamSkates Coaching Team" 
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                
                {/* Overlay Name Tag */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-8 pt-24">
                    <h3 className="text-white text-3xl font-black uppercase italic tracking-tighter leading-none">DreamSkates Team</h3>
                    <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mt-2">Certified Coaches • Singapore (EST. 2024)</p>
                </div>
              </div>

            </motion.div>
          </div>

          {/* RIGHT: Bio & Philosophy (Takes up 7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold text-xs uppercase tracking-widest mb-6">
                <Flag className="w-3.5 h-3.5" />
                <span>ICP & SRF Certified Standards • Singapore</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-[0.95] uppercase italic tracking-tighter">
                Lead with <span className="text-blue-600">Passion,</span> <br />
                Train with Purpose.
              </h2>

              <div className="text-slate-600 text-lg font-medium leading-relaxed mb-8 space-y-4">
                <p>
                  Established in Singapore in 2024 (UEN: 53497280B), <span className="text-slate-900 font-bold">DreamSkates Academy</span> was founded to give children, youth, and adults a structured and inspiring environment to master inline skating.
                </p>
                <p>
                  Our instructors combine international <span className="text-blue-600 font-bold italic">ICP certification</span> with hands-on competitive experience in the Singapore Rollersports Championships (SRSC) Rollercross. Whether it's taking your first glide at East Coast Park or mastering speed turns at Bishan, we guide you every step of the way.
                </p>
              </div>

              {/* Philosophy Box */}
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative group overflow-hidden">
                <Quote className="absolute -top-2 -right-2 text-blue-100 w-24 h-24 rotate-12 opacity-50 transition-transform group-hover:rotate-0 duration-500" />
                <h4 className="flex items-center gap-2 text-xl font-black text-slate-900 mb-4 uppercase italic">
                  <Target className="w-6 h-6 text-blue-600" />
                  The DreamSkates Vision
                </h4>
                <p className="text-slate-700 leading-relaxed font-bold italic relative z-10">
                  "Inline skating is more than wheels; it's a journey of balance, resilience, and pure outdoor joy. Our mission is simple: to help every student glide with confidence and reach their full athletic potential."
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM SECTION: Achievements Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-10 border-t border-slate-100"
        >
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight flex items-center gap-3 shrink-0">
              <Trophy className="w-7 h-7 text-amber-500" />
              Core Highlights & Standards
            </h3>
            <div className="h-px bg-slate-100 w-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item, i) => (
              <div 
                key={i}
                className="group p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="mt-1">
                  <Award className="w-5 h-5 text-blue-600 group-hover:scale-125 transition-transform" />
                </div>
                <p className="text-slate-700 text-sm font-bold uppercase leading-tight tracking-tight">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}