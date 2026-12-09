"use client";

import React from "react";
import { Quote } from "lucide-react";

export default function InaugurationSection() {
  return (
    <section className="py-20 sm:py-24 bg-slate-50 overflow-hidden font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* --- LEFT SIDE: 3-IMAGE COLLAGE --- */}
          <div className="relative">
            {/* Background Accent */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative grid grid-cols-12 gap-4">
              {/* Main Image (Large) */}
              <div className="col-span-8 relative z-20">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="/indoor-rink.jpg" 
                    alt="DreamSkates Indoor Skate School and Pro Shop" 
                    className="w-full h-[380px] sm:h-[400px] object-cover"
                  />
                </div>
              </div>

              {/* Top Right Image */}
              <div className="col-span-4 self-end mb-8 relative z-30">
                <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="/indoor-slope.jpg" 
                    alt="Beginner-friendly Indoor Slope" 
                    className="w-full h-[180px] object-cover"
                  />
                </div>
              </div>

              {/* Bottom Right Image (Overlapping) */}
              <div className="col-span-10 col-start-3 -mt-16 relative z-40">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 bg-blue-600/10 z-10"></div>
                  <img 
                    src="/indoor-students.jpg" 
                    alt="DreamSkates Students and Coach" 
                    className="w-full h-[220px] object-cover object-center"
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
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-600 font-black text-xs sm:text-sm uppercase tracking-[0.25em]">
                <span className="w-8 h-[2px] bg-blue-600"></span>
                A Historic Milestone
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.15] uppercase italic tracking-tight">
                Singapore’s only Indoor skate school in the west
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              <p className="text-slate-900 font-bold text-base sm:text-lg">
                From Humble Beginnings to Singapore’s Premier Indoor Skate School.
              </p>
              <p>
                Founded in 2024, Dreamskates Academy began with a simple mission: to share the joy of inline skating with anyone eager to learn. What started as small, ad-hoc outdoor coaching sessions quickly grew into a thriving community of skaters of all ages—from 4-year-olds taking their very first stride to adults rediscovering an active lifestyle.
              </p>
              <p>
                Today, we are proud to welcome you to our full-fledged indoor skate school and pro shop nestled in the heart of Jurong Lake Gardens. Purpose-built with custom beginner-friendly slopes and weather-proof training spaces, our facility is designed to make learning safe, structured, and fun—rain or shine. Whether you are stepping onto wheels for the first time or looking to sharpen your skills, Dreamskates Academy is where your skating journey takes off.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
