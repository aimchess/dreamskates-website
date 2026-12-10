"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  Trophy, 
  Film, 
  PartyPopper, 
  Compass, 
  ChevronRight,
  Flame,
  MessageCircle,
  Play
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

type ProgramCategory = 
  | "weekly-lessons"
  | "holiday-camps"
  | "urban-skate"
  | "rollercross-2026"
  | "mini-comp-2026"
  | "speed-slalom";

export default function ProgramsHubPage() {
  const { openDemoModal } = useDemoModal();
  const [activeTab, setActiveTab] = useState<ProgramCategory>("weekly-lessons");
  
  // Sub-layer states
  const [weeklyLayer, setWeeklyLayer] = useState<"level-1" | "level-2" | "level-3" | "freestyle">("level-1");
  const [campLayer, setCampLayer] = useState<"learn-to-skate" | "multisports">("learn-to-skate");
  const [urbanLayer, setUrbanLayer] = useState<"christmas" | "city-skate">("christmas");
  const [slalomLayer, setSlalomLayer] = useState<"2022" | "2023">("2023");

  // Sync with URL hash if present
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as ProgramCategory;
    if (
      hash === "weekly-lessons" ||
      hash === "holiday-camps" ||
      hash === "urban-skate" ||
      hash === "rollercross-2026" ||
      hash === "mini-comp-2026" ||
      hash === "speed-slalom"
    ) {
      setActiveTab(hash);
    }
  }, []);

  const handleTabChange = (tab: ProgramCategory) => {
    setActiveTab(tab);
    window.history.replaceState(null, "", `#${tab}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* =========================================================================
          HERO BANNER
          ========================================================================= */}
      <section className="relative w-full pt-32 pb-20 sm:pt-36 sm:pb-24 bg-slate-950 text-white overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[350px] h-[250px] bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-cyan-300 text-xs font-black uppercase tracking-wider mb-4">
            <Sparkles size={13} className="text-cyan-400" />
            <span>NROC Certified Syllabus • Jurong Lake Gardens</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tight leading-tight mb-4">
            ACADEMY <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">PROGRAMMES</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-medium mb-6 leading-relaxed">
            From structured weekly progressions and holiday camps to exciting competitions and themed urban night skates.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
              <MapPin size={13} className="text-cyan-400" />
              Jurong Lake Gardens
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
              <Clock size={13} className="text-cyan-400" />
              1-Hour Trial Lesson: $40
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN PROGRAM NAVIGATION TABS (6 CATEGORIES)
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl -mt-7 relative z-30">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 shadow-xl border border-slate-200/90 flex flex-wrap gap-1.5 sm:gap-2 justify-center">
          
          <button
            onClick={() => handleTabChange("weekly-lessons")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "weekly-lessons"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <Film size={14} />
            <span>Weekly Lessons</span>
          </button>

          <button
            onClick={() => handleTabChange("holiday-camps")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "holiday-camps"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <Compass size={14} />
            <span>Holiday Camps</span>
          </button>

          <button
            onClick={() => handleTabChange("urban-skate")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "urban-skate"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <PartyPopper size={14} />
            <span>Themed Urban Skate</span>
          </button>

          <button
            onClick={() => handleTabChange("rollercross-2026")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "rollercross-2026"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <Trophy size={14} />
            <span>SRSC Rollercross 2026</span>
          </button>

          <button
            onClick={() => handleTabChange("mini-comp-2026")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "mini-comp-2026"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <Flame size={14} />
            <span>Ernsports Mini Comp 2026</span>
          </button>

          <button
            onClick={() => handleTabChange("speed-slalom")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "speed-slalom"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100"
            }`}
          >
            <Sparkles size={14} />
            <span>SRSC Speed Slalom (2022 &amp; 2023)</span>
          </button>

        </div>
      </div>

      {/* =========================================================================
          CONTENT SECTION ACCORDING TO SELECTED PROGRAM
          ========================================================================= */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mt-12">
        
        {/* =====================================================================
            1. WEEKLY LESSONS (LAYER: LEVEL 1, 2, 3, INLINE FREESTYLE + VIDEOS)
            ===================================================================== */}
        {activeTab === "weekly-lessons" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Sub-Layer Selector */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
                Select Layer:
              </span>
              {[
                { key: "level-1", label: "Level 1 Foundation (Video)" },
                { key: "level-2", label: "Level 2 Intermediate (Video)" },
                { key: "level-3", label: "Level 3 Advanced" },
                { key: "freestyle", label: "Inline Freestyle" }
              ].map((layer) => (
                <button
                  key={layer.key}
                  onClick={() => setWeeklyLayer(layer.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    weeklyLayer === layer.key
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            {/* Sub-Layer: Level 1 */}
            {weeklyLayer === "level-1" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Video Player */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-slate-900 group">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster="/level1-stand-fall.jpg"
                        className="w-full h-full object-cover"
                      >
                        <source src="/level-1.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md">
                          Level 1 Video
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-wider">
                      <span>Beginner • Ages 4+ to Adults</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                      Level 1: <span className="text-blue-600">Foundation &amp; Balance</span>
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                      First-time skaters master upright stance, safe falling (safety is our top priority), smooth glides, and reliable stops. Purpose-built slopes and weather-proof indoor/covered spaces make learning safe and enjoyable from day one.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {[
                        "Stand Up & Safe Fall Recovery",
                        "V Walk",
                        "11 Roll",
                        "Scissors Roll",
                        "Heel Brake (Down slope)",
                        "Swizzles",
                        "Scootering",
                        "Scooter Turn",
                        "Alternate Scootering",
                        "A-Frame Turn",
                        "A-Frame Stop"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-bold bg-slate-50 p-2 rounded-xl border border-slate-100">
                          <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        onClick={openDemoModal}
                        className="py-3 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Calendar size={14} />
                        <span>Book 1-Hour Trial ($40)</span>
                      </button>
                      <Link
                        href="/programs/level-1"
                        className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                      >
                        View Full Level 1 Syllabus
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-Layer: Level 2 */}
            {weeklyLayer === "level-2" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Video Player */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-slate-900 group">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster="/level2-slope-stop.jpg"
                        className="w-full h-full object-cover"
                      >
                        <source src="/level-2.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-600 text-white shadow-md">
                          Level 2 Video
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-black uppercase tracking-wider">
                      <span>Intermediate • Agility &amp; Maneuvers</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                      Level 2: <span className="text-cyan-600">Agility &amp; Control</span>
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                      Develop full spatial awareness, rapid cornering, and smooth transitions. Skaters advance into parallel turns, crossovers, backward stride dynamics, and slope descent control.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {[
                        "Backward striding and glide",
                        "Parallel turns",
                        "Forward crossover turns",
                        "T-stop",
                        "Slope confidence",
                        "Forward to backward transitions",
                        "One foot skating",
                        "Spin stop"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-bold bg-slate-50 p-2 rounded-xl border border-slate-100">
                          <CheckCircle2 size={15} className="text-cyan-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        onClick={openDemoModal}
                        className="py-3 px-6 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Calendar size={14} />
                        <span>Book 1-Hour Trial ($40)</span>
                      </button>
                      <Link
                        href="/programs/level-2"
                        className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                      >
                        View Full Level 2 Syllabus
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-Layer: Level 3 */}
            {weeklyLayer === "level-3" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10">
                <div className="max-w-3xl space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-black uppercase tracking-wider">
                    <span>Advanced • Speed &amp; Urban Precision</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                    Level 3: <span className="text-purple-600">Advanced Mastery</span>
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                    Designed for confident gliders ready to unlock maximum velocity and complete maneuverability across diverse outdoor terrains, asphalt trails, and urban obstacles.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {[
                      "Forward to backward transitions",
                      "Backward crossovers",
                      "Powerslides",
                      "Hockey stop",
                      "Heel and toe glides",
                      "Rolling/Hopping over kerbs obstacles"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-bold bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <CheckCircle2 size={15} className="text-purple-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 text-purple-900 text-xs flex items-center justify-between gap-4">
                    <span>Level 3 syllabus demonstration video can be uploaded here.</span>
                    <a
                      href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Level%203%20Advanced%20coaching."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-700 transition-all shrink-0"
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-Layer: Inline Freestyle */}
            {weeklyLayer === "freestyle" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10">
                <div className="max-w-3xl space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-black uppercase tracking-wider">
                    <span>Artistic &amp; Slalom • Precision Control</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight">
                    Inline <span className="text-pink-600">Freestyle</span>
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                    Skaters perform tricks around a straight line of equally spaced cones! There are 5 categories of tricks: sitting, jumping, spinning, wheeling, and others.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {[
                      "Freestyle slalom",
                      "Freestyle slide",
                      "Speed slalom"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-bold bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <CheckCircle2 size={15} className="text-pink-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-200 text-pink-900 text-xs flex items-center justify-between gap-4">
                    <span>Inline Freestyle video demonstration can be uploaded here.</span>
                    <a
                      href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Inline%20Freestyle%20lessons."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-pink-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-pink-700 transition-all shrink-0"
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            2. HOLIDAY CAMPS (LAYER: 3 DAY LEARN TO SKATE, 3 DAY MULTISPORTS)
            ===================================================================== */}
        {activeTab === "holiday-camps" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Sub-Layer Selector */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
                Select Camp:
              </span>
              {[
                { key: "learn-to-skate", label: "3-Day Learn to Skate Holiday Camp" },
                { key: "multisports", label: "3-Day Multisports Camp" }
              ].map((layer) => (
                <button
                  key={layer.key}
                  onClick={() => setCampLayer(layer.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    campLayer === layer.key
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            {/* 3 Day Learn to Skate Camp */}
            {campLayer === "learn-to-skate" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
                        School Holiday Special • Ages 4 to 12
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                        Includes Brand-New Inline Skates &amp; Full Gear to Keep
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-3">
                      3-Day Learn to Skate Holiday Camp
                    </h2>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-2xl font-black text-blue-600">3 Day x 2-Hour Sessions</div>
                    <div className="text-xs text-slate-500 font-bold uppercase">Brand-New Skates &amp; Gear to Keep</div>
                  </div>
                </div>

                <div className="space-y-2 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  <p>
                    An immersive, action-packed holiday camp designed to transform complete beginners into confident, fearless skaters in just 3 days! Includes a brand new set of skates, gears and helmet, guided instruction, light refreshments, and games.
                  </p>
                  <p className="text-slate-800 font-semibold">
                    Our Learn to Skate camp consists of a progressive structure, covering Level 1 skating skills!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Day 1: Foundations &amp; Safety</h4>
                    <p className="text-xs text-slate-500">Standing up, forward glide, and safe falling methods.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Day 2: Control &amp; Steering</h4>
                    <p className="text-xs text-slate-500">Basic turns, braking skills, and forward swizzles.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Day 3: Outdoor confidence (or games on skates in the event of a rainy day)</h4>
                    <p className="text-xs text-slate-500">Skate on the PCN using newly learnt skills.</p>
                  </div>
                </div>

                {/* Camp Video Player */}
                <div className="flex justify-center">
                  <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    >
                      <source src="/3-days-learn-to-skate-camp.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20the%203-Day%20Learn%20to%20Skate%20Holiday%20Camp."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>Inquire Camp Schedule on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* 3 Day Multisports Camp */}
            {campLayer === "multisports" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-800">
                        Multi-Activity Adventure • Ages 5 to 14
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                        Includes Brand-New Inline Skates &amp; Full Gear to Keep
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-3">
                      3-Day Multisports Camp
                    </h2>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-2xl font-black text-blue-600">Multi-Discipline Fun</div>
                    <div className="text-xs text-slate-500 font-bold uppercase">Lunch Provided</div>
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Give your kids the ultimate multi-sport experience at Jurong Lake Gardens! Over three action-packed days, let your little ones pick up inline skating, skateboarding, and aikido—guided by passionate coaches from Dreamskates Academy, United Skates, and Aikiforest. Every camper receives a brand-new pair of skates, protective gear, and a helmet to keep!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Inline Skating • Dreamskates Academy</h4>
                    <p className="text-xs text-slate-500">Balance, forward glide, safe falling techniques, and basic turns.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Skateboarding • United Skates</h4>
                    <p className="text-xs text-slate-500">Board stance, pushing, carving, and basic ramp confidence.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Aikido • AikiForest</h4>
                    <p className="text-xs text-slate-500">Coordination, body awareness, self-discipline, and safe ukemi (rolling/falling) skills.</p>
                  </div>
                </div>

                {/* Multisports Camp Video */}
                <div className="flex justify-center">
                  <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    >
                      <source src="/multisports-camp-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20the%203-Day%20Multisports%20Camp."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>Inquire Multisports Camp on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            3. THEMED URBAN SKATE (LAYER: CHRISTMAS ADVENTURE, HALLOWEEN)
            ===================================================================== */}
        {activeTab === "urban-skate" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Sub-Layer Selector */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
                Select Event:
              </span>
              {[
                { key: "christmas", label: "Christmas Adventure" },
                { key: "city-skate", label: "Experience Skating in the City" }
              ].map((layer) => (
                <button
                  key={layer.key}
                  onClick={() => setUrbanLayer(layer.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    urbanLayer === layer.key
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            {/* Christmas Adventure */}
            {urbanLayer === "christmas" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-red-100 text-red-700">
                    Festive Community Skate
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                    Christmas Adventure on Wheels
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Celebrate the holiday season on wheels! Skaters dressed in festive costumes glide through illuminated waterfront park trails, accompanied by upbeat holiday tunes, glowing LED wheel displays, and Santa cheer. Suitable for parents, kids, and youth skaters.
                </p>

                {/* Christmas Adventure Video */}
                <div className="flex justify-center">
                  <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-red-900/40 shadow-xl">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    >
                      <source src="/christmas-adventure-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'd%20like%20to%20know%20more%20about%20the%20Christmas%20Adventure%20skate."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <MessageCircle size={14} className="text-emerald-400" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Experience Skating in the City */}
            {urbanLayer === "city-skate" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-100 text-cyan-800">
                    Scenic City Skate
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                    Experience Skating in the City
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Explore the heart of Singapore on wheels! Enjoy a guided, scenic group skate along smooth urban waterfront routes and iconic city landmarks. Suitable for confident beginners, parents, kids, and youth skaters looking to explore the city on wheels.
                </p>

                {/* City Skate Video */}
                <div className="flex justify-center">
                  <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-cyan-900/40 shadow-xl">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    >
                      <source src="/city-skating-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'd%20like%20to%20know%20more%20about%20Experience%20Skating%20in%20the%20City."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <MessageCircle size={14} className="text-emerald-400" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            4. SRSC ROLLERCROSS 2026 (SINGLE EVENT SHOWCASE)
            ===================================================================== */}
        {activeTab === "rollercross-2026" && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-800">
                  National Championship Circuit
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                  SRSC Rollercross 2026
                </h2>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-blue-600">Single Major Event</div>
                <div className="text-xs text-slate-500 font-bold uppercase">Singapore Rollersports</div>
              </div>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              The premier national obstacle and sprint race in Singapore. DreamSkates Academy competitors train on specialized agility setups, sharp berm turns, sprint accelerations, and ramp clearing, testing their skill and courage against Singapore’s top club racers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Trophy size={20} className="text-amber-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Obstacle Sprint</h4>
                <p className="text-xs text-slate-500">Fast-paced sprint course with chicanes, ramps, and deceleration lines.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <CheckCircle2 size={20} className="text-blue-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Competitive Squad</h4>
                <p className="text-xs text-slate-500">Coached by experienced SRSC competitors with personalized race tactics.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Sparkles size={20} className="text-cyan-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">National Benchmark</h4>
                <p className="text-xs text-slate-500">Official championship event sanctioned under Singapore Rollersports.</p>
              </div>
            </div>

            {/* SRSC Rollercross Video */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-black"
                >
                  <source src="/rollercross.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20SRSC%20Rollercross%20training."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
              >
                <MessageCircle size={15} />
                <span>Inquire Competitive Squad on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* =====================================================================
            5. ERNSPORTS MINI COMP 2026 (SINGLE EVENT SHOWCASE)
            ===================================================================== */}
        {activeTab === "mini-comp-2026" && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
                  Grassroots Invitational
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                  Ernsports Mini Comp 2026
                </h2>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-blue-600">Single Major Event</div>
                <div className="text-xs text-slate-500 font-bold uppercase">Friendly Challenge</div>
              </div>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              A high-spirited invitational mini tournament designed to introduce junior and novice skaters to the thrill of friendly competition. Focuses on sportsmanship, personal best times, cone accuracy, and community celebration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Trophy size={20} className="text-amber-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Junior Divisions</h4>
                <p className="text-xs text-slate-500">Age categories tailored for first-time competitors.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <CheckCircle2 size={20} className="text-emerald-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Timed Speed Slalom</h4>
                <p className="text-xs text-slate-500">Sprint accuracy through standard competition cone spacing.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <Sparkles size={20} className="text-blue-500 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Medals &amp; Recognition</h4>
                <p className="text-xs text-slate-500">Celebrating every child’s effort, courage, and perseverance.</p>
              </div>
            </div>

            {/* Ernsports Mini Comp Video & Photo Gallery */}
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="relative w-full max-w-md aspect-[9/16] sm:aspect-video sm:max-w-2xl rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  >
                    <source src="/ern-sports.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { src: "/1.jpeg", alt: "Ernsports Mini Comp Podium Winners" },
                  { src: "/ern-sports-2.jpeg", alt: "DreamSkates Team at Ernsports Mini Comp" },
                  { src: "/ern-sports-3.jpeg", alt: "Ernsports Medalist with Family" },
                  { src: "/4.jpeg", alt: "Cone Slalom Run at Ernsports" },
                  { src: "/5.jpeg", alt: "Junior Skater Slalom Action" },
                  { src: "/6.jpeg", alt: "Slalom Agility Turn" }
                ].map((photo, idx) => (
                  <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20the%20Ernsports%20Mini%20Comp."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
              >
                <MessageCircle size={15} />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* =====================================================================
            6. SRSC JUNIOR SPEED SLALOM 2022 & 2023 (LAYER: 2022, 2023)
            ===================================================================== */}
        {activeTab === "speed-slalom" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Sub-Layer Selector */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
                Select Year:
              </span>
              {[
                { key: "2023", label: "SRSC 2023 Speed Slalom" },
                { key: "2022", label: "SRSC 2022 Speed Slalom" }
              ].map((layer) => (
                <button
                  key={layer.key}
                  onClick={() => setSlalomLayer(layer.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    slalomLayer === layer.key
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            {/* SRSC 2023 */}
            {slalomLayer === "2023" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-800">
                    Singapore Rollersports Championships 2023
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                    SRSC Junior Speed Slalom 2023
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Showcasing explosive 12-meter acceleration and precision one-foot slalom passes across 20 cones at 80cm intervals. DreamSkates competitors and coaches achieved personal best sprint timings under international regulation timing gates.
                </p>

                {/* SRSC 2023 Video & Action Photo */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <div className="relative w-full aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain bg-black"
                      >
                        <source src="/srsc-speed-slalom.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                      <img
                        src="/srsc-speed-slalom-photo.jpeg"
                        alt="SRSC Junior Speed Slalom Action"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Speed%20Slalom%20training."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <MessageCircle size={14} className="text-emerald-400" />
                    <span>Inquire Speed Slalom on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* SRSC 2022 */}
            {slalomLayer === "2022" && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-800">
                    Singapore Rollersports Championships 2022
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-slate-900 tracking-tight leading-tight mt-2">
                    SRSC Junior Speed Slalom 2022
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  The foundational championship campaign where our coaching ethos in edge control, explosive foot turnover, and mental composure proved itself on the national stage.
                </p>

                {/* SRSC 2022 Video & Action Photo */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <div className="relative w-full aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden bg-black border-2 border-slate-900 shadow-xl">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain bg-black"
                      >
                        <source src="/srsc-speed-slalom-2.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                      <img
                        src="/srsc-speed-slalom-photo.jpeg"
                        alt="SRSC Junior Speed Slalom Action"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/6588549745?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Speed%20Slalom%20training."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <MessageCircle size={14} className="text-emerald-400" />
                    <span>Inquire Speed Slalom on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
