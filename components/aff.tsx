"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

export default function AffiliationSection() {
   const affiliations = [
    {
      name: "Singapore Rollersports Federation",
      short: "SRF",
      logo: "https://ui-avatars.com/api/?name=SRF&background=0052FF&color=fff&size=128",
      desc: "National Sports Association"
    },
    {
      name: "National Registry of Coaches",
      short: "NROC",
      logo: "https://ui-avatars.com/api/?name=NROC&background=0f172a&color=fff&size=128",
      desc: "Singapore Certified Standards"
    },
    {
      name: "Singapore Rollersports Championships",
      short: "SRSC",
      logo: "https://ui-avatars.com/api/?name=SRSC&background=2563eb&color=fff&size=128",
      desc: "Competitive Rollercross Circuit"
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* --- CENTERED COMPACT HEADER --- */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-bold text-[10px] uppercase tracking-widest border border-blue-100">
            <ShieldCheck size={12} strokeWidth={3} />
            Official Recognition & Standards
          </div>
          <h2 className="text-2xl md:text-4xl font-black uppercase italic tracking-tighter text-slate-900 leading-none">
            Our <span className="text-blue-600">Affiliations</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider opacity-70">
            Aligned with National & International Rollersports Governing Standards in Singapore
          </p>
        </div>

        {/* --- COMPACT LOGO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {affiliations.map((org, index) => (
            <div 
              key={index} 
              className="group relative bg-slate-50 rounded-3xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-blue-100/50 border border-slate-100/50"
            >
              {/* Compact Logo Container */}
              <div className="relative w-20 h-20 mb-4 flex items-center justify-center group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105">
                <img 
                  src={org.logo} 
                  alt={org.name}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-sm"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${org.short}&background=0052FF&color=fff&size=128`;
                  }}
                />
              </div>

              {/* Text Info */}
              <div className="space-y-1">
                <h3 className="text-slate-900 font-black uppercase italic text-sm leading-tight px-2">
                  {org.name}
                </h3>
                <span className="inline-block text-[9px] font-black uppercase tracking-[0.15em] text-blue-500 opacity-80">
                  {org.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* --- MINIMAL TRUST BAR --- */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 opacity-40">
            {["SRF Aligned", "NROC Certified Coaches", "Singapore Competitive Pathway"].map((text, i) => (
                <div key={i} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-900"></div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-900">{text}</span>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}