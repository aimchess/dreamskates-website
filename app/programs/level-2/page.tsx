"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Level2Banner from "@/components/ui/Level2Banner";
import DemoBookingCTA from "@/components/demo-booking-cta";
import TestimonialsSection from "@/components/testimonials-section";
import { useDemoModal } from "@/context/DemoContext";
import { 
  Zap, 
  RotateCw, 
  Compass, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Users, 
  Award, 
  ChevronDown, 
  HelpCircle, 
  Flame, 
  Activity, 
  TrendingUp,
  Sliders,
  Check,
  Camera
} from "lucide-react";

export default function Level2Page() {
  const { openDemoModal } = useDemoModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const skills = [
    {
      number: "01",
      title: "Backward Swizzles",
      tagline: "The foundation of reverse skating mobility and flow",
      description: "Skaters learn to propel themselves backwards using the inverse of forward bubbles. Starting with toes turned inwards and heels apart (inverted V), skaters push outward into a wide diamond shape and pull their heels smoothly back together. This builds upper-body reverse orientation and lower-back balance.",
      keyTakeaway: "Unlocks seamless reverse momentum and removes hesitation when rolling backwards.",
      badge: "Reverse Motion",
      img: "/level2-backward-skate.jpg"
    },
    {
      number: "02",
      title: "Backward Scootering",
      tagline: "One-legged backward pushes with single-skate steering",
      description: "While one skate glides backwards in a straight line, the other skate executes rhythmic backward scooter pushes to the side. This isolates single-leg balance and teaches skaters how to maintain reverse directional control while generating continuous speed.",
      keyTakeaway: "Mastery of backward weight transfer and directional trajectory control.",
      badge: "Coordination",
      img: "/level2-backward-skate.jpg"
    },
    {
      number: "03",
      title: "Backward C-Cuts",
      tagline: "The engine of high-speed backward cruising and hockey/artistic flow",
      description: "Executing precise semi-circular 'C' shapes with one skate while the other glides in reverse. Skaters dig into their inside edge to carve power into the ground, developing deep ankle flexion, rhythmic cadence, and explosive backward acceleration.",
      keyTakeaway: "Enables continuous backward skating without lifting the wheels from the surface.",
      badge: "Power Carve",
      img: "/level2-backward-skate.jpg"
    },
    {
      number: "04",
      title: "Toe Roll Glide",
      tagline: "Front-wheel elevation drill building extreme ankle stability",
      description: "While rolling forward, the skater lifts the rear wheels of one or both skates off the pavement, gliding purely on the front toe wheel(s). This challenging balance drill targets the tibialis anterior, calves, and core, teaching razor-sharp weight distribution.",
      keyTakeaway: "Develops exceptional ankle stiffness, core equilibrium, and foot control.",
      badge: "Precision Balance",
      img: "/level2-crossover-turn.jpg"
    },
    {
      number: "05",
      title: "One Foot Glide",
      tagline: "The golden benchmark of inline skating balance mastery",
      description: "Lifting one skate completely off the ground and gliding straight for extended distances on a single skate. Skaters learn to align their nose, knee, and skate in a vertical axis, eliminating side-to-side wobble and preparing for advanced speed skating strides.",
      keyTakeaway: "Transforms wobbly glides into athletic, razor-sharp single-leg mastery.",
      badge: "Core Balance",
      img: "/level2-slope-stop.jpg"
    },
    {
      number: "06",
      title: "T-Stop & T-Stop Down Slope",
      tagline: "The pro standard for stopping on flat surfaces and downhill slopes",
      description: "The skater drags the four wheels of their trailing skate perpendicularly behind the front skate to form a letter 'T'. Skaters master varying the pressure on inside wheel edges to decelerate smoothly on level ground and safely navigate steep downhill slopes and park connector inclines.",
      keyTakeaway: "Guarantees complete control on outdoor park slopes, bridges, and inclines.",
      badge: "Slope Safety",
      img: "/level2-slope-stop.jpg"
    },
    {
      number: "07",
      title: "Spin Stop",
      tagline: "A stylish, rapid 180° rotation stop for emergency halts",
      description: "By initiating a quick upper-body wind-up and snapping into a 180° pivot, the skater uses centrifugal friction across both skates to arrest forward momentum instantly within inches. A vital street-skating and hockey maneuver.",
      keyTakeaway: "Instant emergency stopping capability without requiring a rear brake pad.",
      badge: "Emergency Halt",
      img: "/level2-crossover-turn.jpg"
    },
    {
      number: "08",
      title: "Parallel Turn",
      tagline: "Carving tight, banked corners with synchronized parallel skates",
      description: "Both skates tilt together on corresponding edges (inside edge of outer skate, outside edge of inner skate) while banking smoothly into the turn. Skaters lead with their inner shoulder and drop their hips to carve sharp curves without losing rolling velocity.",
      keyTakeaway: "High-speed cornering without losing momentum or skidding out.",
      badge: "High-Speed Carve",
      img: "/level2-crossover-turn.jpg"
    },
    {
      number: "09",
      title: "Crossover Turn",
      tagline: "The premier technique for generating speed around bends and rinks",
      description: "Skaters step their outside skate completely across and over the inside skate while cornering. Both legs push continuously in sequence, allowing the skater to actually accelerate through tight curves rather than slowing down. The hallmark of competitive speed skaters.",
      keyTakeaway: "Generates massive acceleration and cornering power on turns.",
      badge: "Acceleration",
      img: "/level2-crossover-turn.jpg"
    },
    {
      number: "10",
      title: "Stationary Crossover",
      tagline: "On-the-spot balance and pedal crossing muscle memory drills",
      description: "Before performing crossovers at high speed, skaters drill the cross-step mechanism stationary on grass, mats, and smooth concrete. This builds hip flexibility, ankle strength, and the instinctive coordination needed to prevent skate clipping.",
      keyTakeaway: "Builds flawless muscle memory and eliminates the fear of tripping on turns.",
      badge: "Form Drill",
      img: "/level2-crossover-turn.jpg"
    },
  ];

  const faqs = [
    {
      q: "Who is eligible to join Level 2?",
      a: "Level 2 is designed for students who have graduated from Level 1, or skaters who can already stand, balance, glide forward smoothly, and perform basic stops. If you are unsure of your child's current level, our coaches provide a free 15-minute level assessment."
    },
    {
      q: "Why is learning to stop down a slope (T-Stop Down Slope) so critical?",
      a: "Singapore's outdoor park connectors (PCN), East Coast Park bridges, and pedestrian walkways feature continuous gradients and ramps. Mastering the T-stop down slope ensures skaters can safely regulate their descent speed and prevent runaway downhill acceleration."
    },
    {
      q: "Does my child still need a heel brake in Level 2?",
      a: "In Level 2, we begin teaching brake-independent stops such as the T-Stop and Spin Stop. Skaters can continue using their heel brake as a backup, but many choose to remove it as their T-stops become instinctive and reliable."
    },
    {
      q: "What pathway does Level 2 prepare skaters for?",
      a: "Level 2 graduates possess the agility and edge mastery required for speed skating racing pathways, SRSC (Singapore Roller Sports Championships), slalom obstacle racing, and rollercross."
    },
    {
      q: "How many sessions is Level 2?",
      a: "Level 2 consists of 8 to 10 progressive sessions. Because skills like crossovers and backward C-cuts require muscle memory, regular weekly practice is encouraged."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-16">
      
      {/* Hero Banner with Custom Level 2 Photo */}
      <Level2Banner />

      {/* =========================================================================
          KEY HIGHLIGHTS BAR
          ========================================================================= */}
      <section className="relative z-30 -mt-10 sm:-mt-14 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xl">
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-cyan-50/60">
            <div className="w-11 h-11 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <RotateCw className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Skill Focus</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">Agility &amp; Reverse</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-blue-50/60">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Curriculum</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">10 Advanced Drills</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-indigo-50/60">
            <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Outdoor Ready</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">Slope &amp; PCN Control</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-emerald-50/60">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Next Level</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">Speed &amp; Racing</strong>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: OVERVIEW WITH REALISTIC LEVEL 2 BACKWARD SKATING PHOTO
          ========================================================================= */}
      <section className="py-16 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100/80 border border-cyan-200 text-cyan-800 text-xs font-black uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-cyan-600" />
              <span>Intermediate Maneuvers</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight leading-[1.05]">
              Master Dynamic Flow, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Reverse Speed &amp; Slopes</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Once a skater is confident rolling forward, <strong className="text-slate-900 font-bold">Level 2</strong> unlocks complete three-dimensional mastery. We guide students beyond basic forward glides into backward power carves, slope control, and high-speed cornering.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From the elegant precision of a one-foot glide to the raw acceleration of crossover turns and the downhill reassurance of a T-stop on steep inclines, Level 2 creates truly versatile athletes.
            </p>

            {/* Feature Bullets */}
            <div className="space-y-2.5 pt-1">
              {[
                "Backward skating mastery: swizzles, backward scootering, and C-cuts.",
                "Advanced edge control for razor-sharp parallel turns and crossover power.",
                "Downhill slope speed regulation with T-stops on Singapore park connectors.",
                "Emergency halt execution with the dynamic 180° Spin Stop.",
                "Direct pathway to competitive speed skating and SRSC championship racing."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={openDemoModal}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-blue-500/25 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Book Level 2 Evaluation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/6584258329?text=Hi%20DreamSkates!%20I'm%20interested%20in%20Level%202%20Intermediate%20program."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 text-center"
              >
                WhatsApp Coaching Team
              </a>
            </div>

          </div>

          {/* REALISTIC PHOTO 1: BACKWARD SKATING ON BISHAN-AMK PARK CONNECTOR */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-2xl bg-slate-100">
              <img 
                src="/level2-backward-skate.jpg" 
                alt="Skater doing backward skating on Bishan-AMK Park Connector Singapore" 
                className="w-full h-auto object-cover max-h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 block mb-1">
                  Park Connector Network (PCN) Ready
                </span>
                <h4 className="text-lg font-black uppercase italic">
                  Backward Flow &amp; Spatial Awareness
                </h4>
                <p className="text-xs text-slate-200">
                  Executing reverse swizzles, scootering, and C-cuts with effortless poise.
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 sm:bottom-6 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-black text-lg shadow-sm">
                ⚡
              </div>
              <div>
                <strong className="text-slate-900 font-black text-xs block">10 Advanced Skills</strong>
                <span className="text-[10px] text-slate-500 font-medium">Ready for Speed &amp; Racing</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: SLOPE CONTROL & DOWNHILL T-STOP (WITH REALISTIC PHOTO)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#060e24] via-[#09153a] to-[#040816] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-black uppercase tracking-wider">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Slope Navigation &amp; Downhill Safety</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-black uppercase italic tracking-tight text-white leading-[1.08]">
                Taming Singapore&apos;s Slopes: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
                  Downhill T-Stops &amp; Slope Deceleration
                </span>
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
                Indoor rinks are completely flat, but outdoor park connectors feature footbridges, gentle ramps, and winding downward slopes. In Level 2, we teach students how to regulate downhill speed with pinpoint precision.
              </p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                By dragging the wheels of the trailing skate perpendicularly in a controlled &apos;T&apos; stance, skaters apply progressive inside-edge friction to control their descent without runaway acceleration.
              </p>
            </div>

            {/* REALISTIC PHOTO 2: T-STOP DOWN SLOPE */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-4 border-cyan-400/30 shadow-2xl">
                <img 
                  src="/level2-slope-stop.jpg" 
                  alt="Skater executing T-stop down slope in Singapore park connector" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block">
                    Technique in Action
                  </span>
                  <span className="text-xs font-bold text-white">
                    T-Stop &amp; Downhill Slope Speed Moderation
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* 3 Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/10 border border-cyan-500/20 backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-cyan-600/30 text-cyan-300 flex items-center justify-center mb-3 font-black text-base border border-cyan-400/30">
                01
              </div>
              <h3 className="text-lg font-black uppercase italic text-white mb-1.5">
                Pressure Modulation
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Progressive friction across all 4 wheels of the trailing skate prevents wheel flat-spotting and sudden lockups.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 border border-blue-500/20 backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-300 flex items-center justify-center mb-3 font-black text-base border border-blue-400/30">
                02
              </div>
              <h3 className="text-lg font-black uppercase italic text-white mb-1.5">
                Low Center of Gravity
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Deep knee bend on the front support skate absorbs slope bumps and maintains grounded stability.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 border border-teal-500/20 backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-teal-600/30 text-teal-300 flex items-center justify-center mb-3 font-black text-base border border-teal-400/30">
                03
              </div>
              <h3 className="text-lg font-black uppercase italic text-white mb-1.5">
                Spin Stop Emergency Exit
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                A dynamic 180° rotational edge slide for stopping within inches if an obstacle suddenly appears.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PHOTO FEATURE: HIGH-SPEED CROSSOVER TURNS
          ========================================================================= */}
      <section className="py-16 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* REALISTIC PHOTO 3: CROSSOVER TURN ACTION */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-xl bg-slate-100">
              <img 
                src="/level2-crossover-turn.jpg" 
                alt="Skater banking into crossover turn around cones with city backdrop" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block">
                  Speed &amp; Agility
                </span>
                <span className="text-sm font-bold text-white">
                  Crossover Turns &amp; Parallel Banking
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-black uppercase tracking-wider">
              <RotateCw className="w-3.5 h-3.5 text-cyan-600" />
              <span>Cornering Acceleration</span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight">
              Cornering Power: Crossovers &amp; Parallel Turns
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Most recreational skaters slow down when they hit a turn. In Level 2, we teach skaters how to step the outside skate completely across and over the inside skate, generating explosive exit acceleration through corners.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We first drill this coordination with stationary crossovers, build confidence through slalom cone courses, and advance to synchronized parallel carved turns at full speed.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <strong className="text-xs font-black text-slate-900 uppercase block mb-1">Stationary Crossovers</strong>
                <p className="text-[11px] text-slate-500">Cross-stepping balance drills on the spot to eliminate fear of skate clipping.</p>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <strong className="text-xs font-black text-slate-900 uppercase block mb-1">Crossover Acceleration</strong>
                <p className="text-[11px] text-slate-500">Continuous power strokes around bends used by competitive speed racers.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          DETAILED CURRICULUM: ALL 10 SKILLS TAUGHT IN LEVEL 2
          ========================================================================= */}
      <section className="py-16 sm:py-24 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 text-cyan-800 text-xs font-black uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Mastery Syllabus</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight mb-3">
            Everything We Teach in <span className="text-cyan-600">Level 2</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Here is the complete syllabus of the 10 advanced techniques taught in Level 2.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skills.map((skill, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-md hover:shadow-xl hover:border-cyan-500 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-cyan-50 text-cyan-800 border border-cyan-200">
                    Module {skill.number} · {skill.badge}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-black text-xs group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                    {skill.number}
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 uppercase italic tracking-tight mb-1.5 group-hover:text-cyan-700 transition-colors">
                  {skill.title}
                </h3>

                <p className="text-xs font-bold text-cyan-600 mb-2 italic">
                  {skill.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                  {skill.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start gap-2 bg-slate-50 p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-700">
                  <strong className="text-slate-900 font-extrabold">Skill Outcome:</strong> {skill.keyTakeaway}
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* =========================================================================
          LESSON FORMATS & OPTIONS (FROM FLYER - NO PRICING)
          ========================================================================= */}
      <section className="py-14 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 p-6 rounded-2xl bg-cyan-50/80 border border-cyan-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-700 text-white">
                DreamSkates Academy
              </span>
              <span className="text-xs font-bold text-cyan-900 flex items-center gap-1">
                📍 Jurong Lake Gardens Skate Park (S619617)
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
              Level 2 Lesson Options: <span className="text-cyan-700">Private &amp; Group</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Duration of each Lesson is <strong>60 min</strong> (Trial: <strong>45 min</strong>). All skates &amp; safety gear provided!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-cyan-200 shadow-xs shrink-0">
            <div className="text-xs">
              <span className="font-extrabold text-slate-900 block">Coach Viv / Coach Leo</span>
              <a 
                href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20inquiring%20about%20Level%202%20lessons%20at%20Jurong%20Lake%20Gardens."
                target="_blank"
                rel="noopener noreferrer"
                className="font-black text-cyan-700 hover:underline flex items-center gap-1"
              >
                <span>WhatsApp: 8425 8329</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 mb-2 inline-block">
                Assessment
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                Trial Class (45min)
              </h4>
              <p className="text-xs text-cyan-700 font-bold mb-2">Level assessment · 45 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Coaches evaluate reverse skating, edge control, and stopping readiness before Level 2 placement.
              </p>
            </div>
            <button
              onClick={openDemoModal}
              className="w-full py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs uppercase tracking-wider text-center transition-all cursor-pointer shadow-xs"
            >
              Book Trial
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-blue-100 text-blue-800 mb-2 inline-block">
                1-on-1 Focus
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                1 PAX Private (8 Lessons)
              </h4>
              <p className="text-xs text-cyan-700 font-bold mb-2">1 to 1 coaching · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Intensive one-on-one edge training, downhill T-stops, and crossovers with up to 4 cancellations.
              </p>
            </div>
            <a
              href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20interested%20in%201%20PAX%20Private%20Level%202%20lessons."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider text-center block transition-all"
            >
              Enquire 1-on-1
            </a>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-2 inline-block">
                Semi-Private
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                2 PAX / 3 PAX Private
              </h4>
              <p className="text-xs text-emerald-600 font-bold mb-2">2 to 3 students · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Pair up with a sibling or friend. Includes up to 4 cancellations for flexible scheduling.
              </p>
            </div>
            <a
              href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20interested%20in%202%20PAX%20or%203%20PAX%20Level%202%20lessons."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider text-center block transition-all"
            >
              Enquire 2/3 PAX
            </a>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-cyan-100 text-cyan-800 mb-2 inline-block">
                Agility Squad
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                Group Lessons (8 Lessons)
              </h4>
              <p className="text-xs text-cyan-700 font-bold mb-2">Max 5 students · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Small group agility drills, slalom cone courses, pack cornering, and slope deceleration.
              </p>
            </div>
            <button
              onClick={openDemoModal}
              className="w-full py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs uppercase tracking-wider text-center transition-all cursor-pointer shadow-xs"
            >
              Join Group
            </button>
          </div>
        </div>

        {/* Flyer Terms Note */}
        <div className="mt-4 p-3.5 rounded-xl bg-slate-100 text-[11px] text-slate-600">
          <strong>Mandatory Safety Protocol:</strong> Safety gear must be worn at all times during lessons; if you do not have safety gear, DreamSkates Academy will provide it complimentary. Private lessons include up to 4 cancellations.
        </div>
      </section>

      {/* =========================================================================
          LINK BACK TO LEVEL 1
          ========================================================================= */}
      <section className="py-8 container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 border border-slate-800">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-black uppercase tracking-wider text-cyan-400">
              Need Foundation First?
            </span>
            <h4 className="text-xl sm:text-2xl font-black uppercase italic">
              Explore Level 1: Foundation &amp; Play
            </h4>
            <p className="text-xs text-slate-300 max-w-md">
              Learn how to stand, fall safely, do swizzles, 11-rolls, and heel brake stops through fun games.
            </p>
          </div>

          <Link
            href="/programs/level-1"
            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all shrink-0"
          >
            <span>View Level 1</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS (FAQ)
          ========================================================================= */}
      <section className="py-14 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-4xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-black uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
            Level 2 FAQs for Skaters &amp; Parents
          </h3>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-black text-xs sm:text-sm text-slate-900 uppercase italic tracking-tight hover:text-cyan-700 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-cyan-600' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Demo Booking CTA */}
      <DemoBookingCTA />

    </div>
  );
}
