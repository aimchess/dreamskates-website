"use client";

import React from 'react';
import { ChevronRight, Star, Trophy, Users, Clock } from 'lucide-react';

export default function FinalCTASection() {
  const benefits = [
    {
      icon: <Star className="w-6 h-6" />,
      text: "Free Trial Class",
      subtext: "No commitment needed",
    },
    {
      icon: <Users className="w-6 h-6" />,
      text: "Certified Coaches",
      subtext: "ICP & SRF accredited",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      text: "Flexible Timing",
      subtext: "Weekend & weekday slots",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      text: "Proven Results",
      subtext: "SRSC & Rollercross circuit",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 border-2 border-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
            <span className="text-sm font-semibold text-blue-300">Singapore Batches • Open Now</span>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
            Ready to Begin Your{" "}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
                Skating Journey?
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-3 bg-gradient-to-r from-blue-500/50 to-sky-500/50 transform rotate-[-1deg] z-0"></span>
            </span>
          </h2>
          
          {/* Subheading */}
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of students who transformed their confidence and stride with DreamSkates Academy Singapore. 
            Your first step to mastering the wheels starts here.
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-blue-400 mb-4">
                  {benefit.icon}
                </div>
                <p className="text-white font-bold text-lg mb-1">{benefit.text}</p>
                <p className="text-gray-400 text-sm">{benefit.subtext}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="https://wa.me/6584258329" target="_blank" rel="noopener noreferrer" className="group bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 px-12 rounded-xl text-lg flex items-center gap-3 shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <span>Join Now</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a href="https://wa.me/6584258329" target="_blank" rel="noopener noreferrer" className="group border-2 border-white/30 hover:border-white/60 text-white font-bold py-5 px-12 rounded-xl text-lg flex items-center gap-3 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 cursor-pointer">
              <span>WhatsApp Us</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          {/* Trust Signals */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <p className="text-gray-400 mb-6">Trusted by parents across Singapore</p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-300">
              <span className="font-semibold">East Coast Park Hub</span>
              <span className="font-semibold">Bishan - AMK Park</span>
              <span className="font-semibold">Jurong Lake Gardens</span>
              <span className="font-semibold">ICP & SRF Standards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-amber-400 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 right-10 w-6 h-6 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
    </section>
  );
}