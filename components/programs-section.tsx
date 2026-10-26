"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  ArrowRight, 
  Gamepad2, 
  CheckCircle2, 
  Layers, 
  Zap, 
  Clock, 
  Users, 
  Footprints, 
  Compass, 
  RotateCw, 
  Sparkles, 
  ChevronRight,
  MapPin,
  Phone,
  UserCheck,
  CalendarCheck,
  MessageCircle,
  HelpCircle,
  Award
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function ProgramsSection() {
  const { openDemoModal } = useDemoModal();
  const [activeTab, setActiveTab] = useState<"all" | "level-1" | "level-2">("all");

  const level1Skills = [
    { title: "Stand Up & Safe Falling", desc: "Superhero ready stance, pad-first safe falling & 4-point tripod recovery" },
    { title: "Swizzles (Bubbles / Lemons)", desc: "Out-and-in foot propulsion developing smooth edge flow without lifting skates" },
    { title: "11 Roll (Parallel Glide)", desc: "Parallel feet posture building core balance, relaxed knees and steady rolling" },
    { title: "Heel Brake Stopping", desc: "Scissor stance weight shift engaging the rear rubber brake stopper firmly" },
    { title: "Scissor Roll", desc: "Staggered foot stance to absorb pavement cracks, bumps, and outdoor pavers" },
    { title: "Scooter Turn", desc: "Single-leg push and lean steering just like riding a kick-scooter" },
    { title: "A-Frame Turn", desc: "Wide stable stance with weight transfer to carve smooth, flowing curves" },
    { title: "A-Frame Stop", desc: "Pivoting heels out and pressing inside wheel edges for brake-free wedge stops" },
  ];

  const level2Skills = [
    { title: "Backward Swizzles", desc: "Inward toe and outward heel propulsion for effortless reverse rolling" },
    { title: "Backward Scootering", desc: "One-legged backward pushes developing directional control and reverse confidence" },
    { title: "Backward C-Cuts", desc: "Carving continuous semi-circular 'C' power strokes for continuous reverse speed" },
    { title: "Toe Roll Glide", desc: "Front-wheel elevation drill building extreme ankle stiffness and poise" },
    { title: "One Foot Glide", desc: "Gliding straight and steady on a single skate, testing core stabilization" },
    { title: "T-Stop & Down Slope T-Stop", desc: "Perpendicular trailing wheel drag for deceleration on flats and steep downhill slopes" },
    { title: "Spin Stop", desc: "Dynamic 180° rotation stop utilizing edge friction to halt momentum instantly" },
    { title: "Parallel Turn", desc: "Carving sharp, banked turns at higher speeds with synchronized parallel skates" },
    { title: "Crossover Turn", desc: "Stepping outer skate over inner skate around bends for explosive exit acceleration" },
    { title: "Stationary Crossover", desc: "On-the-spot foot-crossing balance drills to imprint muscle memory before speed" },
  ];

  const lessonFormats = [
    {
      title: "1-Hour Trial Lesson",
      duration: "60 min (1 Hour)",
      lessons: "1 Trial Session (S$ 40)",
      coachRatio: "Assessment & Intro",
      badge: "S$40 • Gear Included",
      badgeColor: "bg-emerald-100 text-emerald-800",
      description: "Full 1-hour assessment on safe park surfaces with all pro skates and safety equipment provided. Pay online easily via Stripe.",
      features: [
        "Full 1-Hour (60 min) session for S$ 40",
        "All skates & 6-piece safety gear provided",
        "Confidence & balance assessment",
        "Coach feedback for Level 1 or 2 placement"
      ],
      isPopular: true,
      ctaText: "Book Trial ($40)",
      action: "trial"
    },
    {
      title: "1 PAX Private",
      duration: "60 min each",
      lessons: "8 Lessons Package",
      coachRatio: "1 to 1 Coaching",
      badge: "Dedicated",
      badgeColor: "bg-blue-100 text-blue-800",
      description: "Dedicated 1-on-1 personal instruction tailored specifically to your child's learning pace.",
      features: [
        "1 to 1 personal coaching",
        "Up to 4 cancellations / reschedules",
        "Fast-tracked skill progression",
        "Flexible date & time scheduling"
      ],
      ctaText: "Enquire 1-on-1",
      action: "whatsapp"
    },
    {
      title: "2 PAX Semi-Private",
      duration: "60 min each",
      lessons: "8 Lessons Package",
      coachRatio: "2 Students : 1 Coach",
      badge: "Siblings & Friends",
      badgeColor: "bg-emerald-100 text-emerald-800",
      description: "Ideal for siblings, best friends, or parent & child wanting focused coaching together.",
      features: [
        "2 students to 1 coach",
        "Up to 4 cancellations permitted",
        "Shared fun with focused attention",
        "Customized joint milestones"
      ],
      ctaText: "Enquire 2 PAX",
      action: "whatsapp"
    },
    {
      title: "3 PAX Small Group",
      duration: "60 min each",
      lessons: "8 Lessons Package",
      coachRatio: "Up to 5 Students to a Coach",
      badge: "Family & Buddies",
      badgeColor: "bg-purple-100 text-purple-800",
      description: "Form your own private group with cousins, classmates, or neighborhood friends.",
      features: [
        "Private small group circle",
        "Up to 4 cancellations permitted",
        "Team games and friendly challenges",
        "High coach-to-student supervision"
      ],
      ctaText: "Enquire 3 PAX",
      action: "whatsapp"
    },
    {
      title: "Group Lessons",
      duration: "60 min each",
      lessons: "8 Lessons Package",
      coachRatio: "Max 5 Students per Group",
      badge: "Popular Group",
      badgeColor: "bg-cyan-100 text-cyan-800",
      description: "Our structured small group classes. Learn through peer encouragement and team play.",
      features: [
        "Up to 5 students a group",
        "Interactive skating games & races",
        "Teaches sportsmanship & teamwork",
        "Level 1 & Level 2 structured syllabus"
      ],
      ctaText: "Join Group Class",
      action: "trial"
    }
  ];

  return (
    <section id="programs" className="py-12 sm:py-16 bg-white font-sans text-slate-900 border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Compact Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider mb-2.5">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>Structured Training Pathways</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight text-slate-900">
              Our Skating <span className="text-blue-600">Programs</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium mt-1 max-w-xl">
              From first steps &amp; play-based confidence in Level 1 to high-speed agility &amp; slope stops in Level 2.
            </p>
          </div>

          {/* Compact View Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-full border border-slate-200 self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab("all")}
              className={`py-1.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Levels
            </button>
            <button
              onClick={() => setActiveTab("level-1")}
              className={`py-1.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "level-1"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Level 1
            </button>
            <button
              onClick={() => setActiveTab("level-2")}
              className={`py-1.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "level-2"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Level 2
            </button>
          </div>
        </div>

        {/* Compact 2-Column Side-by-Side Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          
          {/* =========================================================================
              LEVEL 1 COMPACT LIGHT CARD
              ========================================================================= */}
          {(activeTab === "all" || activeTab === "level-1") && (
            <div className={`flex flex-col justify-between rounded-2xl bg-slate-50/80 border border-slate-200 p-5 sm:p-6 hover:shadow-lg hover:border-blue-300 transition-all ${
              activeTab === "level-1" ? "lg:col-span-2 max-w-4xl mx-auto w-full" : ""
            }`}>
              <div>
                
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-blue-600 text-white">
                      Level 1
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Ages 4+ · Beginners
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-blue-600 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> 8 Skills + Games
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase italic tracking-tight mb-2">
                  Foundation, Safety &amp; Play
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed font-normal">
                  Ideal for first-time skaters. Kids master upright balance, fall prevention, steady glides, and reliable stops.
                </p>

                {/* PLAY-BASED CALLOUT (Compact Light) */}
                <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 text-xs font-black shadow-xs">
                    <Gamepad2 className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="font-black text-amber-900 uppercase tracking-wide">
                      Kids Learn Best Through Play!
                    </span>
                    <p className="text-amber-800 text-[11px] leading-snug mt-0.5">
                      Every session includes fun obstacle circuits and games (Traffic Lights, Slalom Cones, Limbo Roll) so kids build natural reflexes with zero fear.
                    </p>
                  </div>
                </div>

                {/* Skills Compact List */}
                <div className="space-y-1.5 mb-5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                    What We Teach in Level 1:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {level1Skills.map((item, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-white border border-slate-200/70 text-[11px]">
                        <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          {item.title}
                        </span>
                        <p className="text-[10px] text-slate-500 pl-5 leading-tight mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <Link
                  href="/programs/level-1"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <span>Explore Level 1</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={openDemoModal}
                  className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
                >
                  Book Demo
                </button>
              </div>

            </div>
          )}

          {/* =========================================================================
              LEVEL 2 COMPACT LIGHT CARD
              ========================================================================= */}
          {(activeTab === "all" || activeTab === "level-2") && (
            <div className={`flex flex-col justify-between rounded-2xl bg-slate-50/80 border border-slate-200 p-5 sm:p-6 hover:shadow-lg hover:border-cyan-400 transition-all ${
              activeTab === "level-2" ? "lg:col-span-2 max-w-4xl mx-auto w-full" : ""
            }`}>
              <div>
                
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-cyan-700 text-white">
                      Level 2
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Ages 5+ · Level 1 Graduates
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-cyan-700 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> 10 Advanced Maneuvers
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase italic tracking-tight mb-2">
                  Agility, Maneuvers &amp; Reverse
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed font-normal">
                  For confident skaters ready for 360° dynamic control. Master backward skating, steep slope T-stops, and high-speed crossover carving.
                </p>

                {/* ADVANCED AGILITY CALLOUT (Compact Light) */}
                <div className="mb-4 p-3 rounded-xl bg-cyan-50 border border-cyan-200/80 flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-cyan-600 text-white flex items-center justify-center shrink-0 text-xs font-black shadow-xs">
                    <RotateCw className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="font-black text-cyan-950 uppercase tracking-wide">
                      Slope Safety &amp; Reverse Flow
                    </span>
                    <p className="text-cyan-900 text-[11px] leading-snug mt-0.5">
                      Skaters learn T-stops down slope for outdoor park connectors, 180° spin stops, backward C-cuts, and acceleration through corner crossovers.
                    </p>
                  </div>
                </div>

                {/* Skills Compact List */}
                <div className="space-y-1.5 mb-5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                    What We Teach in Level 2:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {level2Skills.map((item, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-white border border-slate-200/70 text-[11px]">
                        <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                          {item.title}
                        </span>
                        <p className="text-[10px] text-slate-500 pl-5 leading-tight mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <Link
                  href="/programs/level-2"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <span>Explore Level 2</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={openDemoModal}
                  className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
                >
                  Book Demo
                </button>
              </div>

            </div>
          )}

        </div>

        {/* =========================================================================
            LESSON FORMATS & PRIVATE / GROUP OPTIONS (FROM USER FLYER - NO PRICING)
            ========================================================================= */}
        <div className="pt-8 sm:pt-10 border-t border-slate-200">
          
          {/* Header Bar with Location & Coaches */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 p-5 sm:p-6 rounded-2xl bg-blue-50/70 border border-blue-200">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white">
                  DreamSkates Academy
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-900">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  Jurong Lake Gardens Skate Park (S619617)
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase italic tracking-tight">
                Lesson Formats: <span className="text-blue-600">Private &amp; Group Options</span>
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Duration of each Private / Group Lesson and Trial is <strong>60 min (1 Hour for S$ 40)</strong>. All skates &amp; safety gear provided!
              </p>
            </div>

            {/* Coach Contact Pill */}
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200 shadow-xs shrink-0 w-full sm:w-auto">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-xs min-w-0">
                <span className="font-extrabold text-slate-900 block truncate">Coach Viv / Coach Leo</span>
                <a 
                  href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20inquiring%20about%20DreamSkates%20lessons%20at%20Jurong%20Lake%20Gardens."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-blue-600 hover:underline flex items-center gap-1"
                >
                  <MessageCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>8425 8329 (WhatsApp)</span>
                </a>
              </div>
            </div>
          </div>

          {/* 5 Formats Cards Grid (No Pricing) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {lessonFormats.map((fmt, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-2xl bg-white border transition-all flex flex-col justify-between ${
                  fmt.isPopular 
                    ? "border-blue-400 ring-2 ring-blue-500/10 shadow-md" 
                    : "border-slate-200 hover:border-blue-300 hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${fmt.badgeColor}`}>
                      {fmt.badge}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {fmt.duration}
                    </span>
                  </div>

                  <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                    {fmt.title}
                  </h4>

                  <span className="text-[11px] font-bold text-blue-600 block mb-2">
                    {fmt.lessons} · {fmt.coachRatio}
                  </span>

                  <p className="text-[11px] text-slate-500 leading-tight mb-3">
                    {fmt.description}
                  </p>

                  <ul className="space-y-1.5 mb-4 text-[10px] text-slate-600">
                    {fmt.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  {fmt.action === "trial" ? (
                    <button
                      onClick={openDemoModal}
                      className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-black text-[11px] uppercase tracking-wider text-center transition-all cursor-pointer shadow-xs"
                    >
                      {fmt.ctaText}
                    </button>
                  ) : (
                    <a
                      href={`https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20interested%20in%20the%20${encodeURIComponent(fmt.title)}%20package.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] uppercase tracking-wider text-center block transition-all"
                    >
                      {fmt.ctaText}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Terms & Conditions Box (from Flyer) */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 leading-relaxed">
            <span className="font-extrabold text-slate-700 uppercase tracking-wider block mb-1">
              📌 Lesson Guidelines &amp; Policies:
            </span>
            <p>
              • <strong>Safety Gear Protocol:</strong> It is mandatory to wear safety gear (helmet, wrist guards, elbow &amp; knee pads) at all times during lessons; if you do not have safety gear, the school will provide it free of charge.
              <br />
              • <strong>Private Lessons Flexibility:</strong> Private packages (1 PAX, 2 PAX, 3 PAX) include up to 4 cancellations / reschedules for maximum scheduling flexibility.
              <br />
              • <strong>Group Lessons:</strong> Group classes are structured in small groups (up to 5 students) to maintain the highest standard of safety and individual coach attention.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
