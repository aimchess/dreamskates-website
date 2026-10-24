"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Level1Banner from "@/components/ui/Level1Banner";
import DemoBookingCTA from "@/components/demo-booking-cta";
import TestimonialsSection from "@/components/testimonials-section";
import { useDemoModal } from "@/context/DemoContext";
import { 
  ShieldCheck, 
  Gamepad2, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Users, 
  Award, 
  Footprints, 
  Heart, 
  ChevronDown, 
  HelpCircle, 
  Star,
  Zap,
  Smile,
  ShieldAlert,
  Flame,
  Check,
  Camera
} from "lucide-react";

export default function Level1Page() {
  const { openDemoModal } = useDemoModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const skills = [
    {
      number: "01",
      title: "Stand Up & Fall on Skates Safely",
      tagline: "The #1 core skill that removes fear and builds courage",
      description: "Kids learn the proper ready position (knees soft, hands forward like a superhero) and the correct safe fall technique. We teach them to fall forward onto their knee pads, elbows, and wrist guards without injury, then stand up independently using the four-point 'tripod' recovery without rolling away.",
      keyTakeaway: "Zero tears, complete injury prevention, and total independence on the rink.",
      badge: "Core Safety",
      img: "/level1-stand-fall.jpg"
    },
    {
      number: "02",
      title: "Learn to do Swizzles (Bubbles / Lemons)",
      tagline: "Propelling forward smoothly without lifting feet off the ground",
      description: "Swizzles teach essential inside and outside edge control. Skaters start with heels together and toes pointed outward (V-shape), push out to make a round circle like a lemon, and pull toes back together at the front. It builds inner thigh strength and introduces natural propulsion.",
      keyTakeaway: "Develops intuitive edge control and forward momentum with both feet safely planted.",
      badge: "Edge Control",
      img: "/level1-swizzle-glide.jpg"
    },
    {
      number: "03",
      title: "11 Roll (Parallel Glide)",
      tagline: "Mastering balance and smooth rolling with parallel feet",
      description: "Named after the parallel digits '11', this skill trains skaters to maintain a narrow, parallel skate stance with knees flexed and shoulders level while gliding forward. It eliminates wobbly ankles and teaches kids how to ride their glide smoothly.",
      keyTakeaway: "Builds core balance, correct posture alignment, and steady rolling rhythm.",
      badge: "Balance",
      img: "/level1-stand-fall.jpg"
    },
    {
      number: "04",
      title: "Heel Brake Stopping",
      tagline: "The most reliable, essential stopping mechanism for inline skaters",
      description: "Skaters enter a scissor stance with their braking skate out front, bend their support knee deeply, and lift their front toes up to press the rubber heel brake firmly into the pavement. We drill smooth, gradual deceleration as well as emergency halts.",
      keyTakeaway: "Gives children the absolute certainty that they can stop whenever they want.",
      badge: "Stopping Mastery",
      img: "/level1-swizzle-glide.jpg"
    },
    {
      number: "05",
      title: "Scissor Roll",
      tagline: "The secret to gliding safely over road cracks, bumps, and pavers",
      description: "By placing one skate ahead of the other in a staggered 'scissor' stance, the skater creates an elongated wheelbase that prevents tipping when encountering pavement cracks, tactile ground tiles, or small debris. An absolute must for Singapore park connectors.",
      keyTakeaway: "Essential stability for outdoor tracks, East Coast Park, and street navigation.",
      badge: "Road Ready",
      img: "/level1-play-games.jpg"
    },
    {
      number: "06",
      title: "Scooter Turn",
      tagline: "Dynamic steering like riding their favorite kick-scooter",
      description: "Kids instinctively understand riding a scooter! We leverage this familiar motor pattern: one skate glides forward providing direction while the other skate pushes gently to the side and steers around smooth gentle arcs.",
      keyTakeaway: "Bridges familiar childhood play with technical directional skating control.",
      badge: "Steering",
      img: "/level1-play-games.jpg"
    },
    {
      number: "07",
      title: "A-Frame Turn",
      tagline: "Wide-stance weight shifting for smooth, fluid curves",
      description: "With feet positioned in a stable 'A' shape slightly wider than shoulder-width, skaters transfer body weight to the outside skate to carve a controlled turn. This teaches pressure sensitivity and natural upper-body rotation.",
      keyTakeaway: "Mastery of weight transfer without tripping or crossing legs prematurely.",
      badge: "Turning",
      img: "/level1-stand-fall.jpg"
    },
    {
      number: "08",
      title: "A-Frame Stop (Snowplow Stop)",
      tagline: "Brake-pad-free stopping using inside wheel edges",
      description: "From a wide A-frame stance, the skater presses their knees slightly inward and pivots both heels outward, applying gentle pressure on the inside edges of all wheels to create friction and come to a gentle stop.",
      keyTakeaway: "Alternative stopping skill that prepares skaters for quad skates and advanced speed stops.",
      badge: "Inside Edge Stop",
      img: "/level1-swizzle-glide.jpg"
    },
  ];

  const games = [
    {
      name: "Traffic Light Challenge",
      tag: "Stopping Reflexes",
      desc: "Green Light means swizzle forward, Yellow Light means scissor roll, and Red Light means instant heel brake or A-frame stop! Trains instant auditory reflexes and emergency stopping without panic.",
      icon: "🚦",
    },
    {
      name: "Cone Safari & Slalom",
      tag: "Steering & Turning",
      desc: "Bright slalom cones represent animals in the jungle. Kids must execute scooter turns and A-frame turns around the cones to complete the safari circuit.",
      icon: "🏎️",
    },
    {
      name: "Limbo Low Roll",
      tag: "Deep Knee Bend",
      desc: "A fun foam noodle bar is held at varying heights. Skaters must sink into their deepest scissor roll posture to glide underneath without knocking the bar down.",
      icon: "🎪",
    },
    {
      name: "Bubble Popper Hunt",
      tag: "Swizzle Propulsion",
      desc: "Coaches draw giant chalk circles on the court or lay out rings. Kids perform swizzles to 'pop' as many bubbles as they can within 60 seconds.",
      icon: "🎈",
    },
  ];

  const faqs = [
    {
      q: "What if my child is scared or has never put on skates before?",
      a: "That is completely normal! Over 90% of our Level 1 students start with zero skating background. Our first session begins entirely off the wheels on grass or non-slip rubber mats, where kids practice safe falling and standing up while playing games. Fear melts away within the first 15 minutes."
    },
    {
      q: "What is the recommended age for Level 1?",
      a: "Level 1 is crafted for children aged 4 to 12 years old, but teenagers and adults who want a structured beginner foundation are warmly welcomed into dedicated age-appropriate batches."
    },
    {
      q: "What equipment does my child need to bring?",
      a: "Every skater must wear a fitted safety helmet, wrist guards, elbow pads, knee pads, and properly fitted inline skates. If you don't own equipment yet, we offer trial gear rentals and expert gear sizing consultations at our Pro Shop."
    },
    {
      q: "How many sessions does it take to graduate from Level 1 to Level 2?",
      a: "Most children complete Level 1 within 6 to 8 sessions (around 6-8 weeks with weekly training). Every student progresses at their own pace, and coaches evaluate readiness using a structured 8-skill checklist before advancing to Level 2."
    },
    {
      q: "Where are Level 1 classes conducted in Singapore?",
      a: "We operate multiple scenic, safe outdoor and indoor training locations including East Coast Park (Cyclist Park & Rink), Bishan-Ang Mo Kio Park, and our sheltered training grounds."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-16">
      
      {/* Hero Banner with Custom Level 1 Photo */}
      <Level1Banner />

      {/* =========================================================================
          KEY HIGHLIGHTS BAR
          ========================================================================= */}
      <section className="relative z-30 -mt-10 sm:-mt-14 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xl">
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-blue-50/60">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Class Ratio</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">1:6 Coach Ratio</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-amber-50/60">
            <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Target Age</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">Ages 4+ Beginners</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-emerald-50/60">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Safety Record</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">100% Gear Protocol</strong>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-purple-50/60">
            <div className="w-11 h-11 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Graduation</span>
              <strong className="text-sm sm:text-base font-black text-slate-900">Level 1 Badge</strong>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: OVERVIEW WITH LEVEL 1 PHOTO SHOWCASE
          ========================================================================= */}
      <section className="py-16 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider">
              <Footprints className="w-3.5 h-3.5" />
              <span>Foundation &amp; First Strides</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight leading-[1.05]">
              Turning First Steps Into <br />
              <span className="text-blue-600">Pure Joy &amp; Balance</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Every great skater started by wobbling on their first pair of wheels. In <strong className="text-slate-900 font-bold">Level 1</strong>, our priority is to build confidence, remove the fear of falling, and make every session an adventure.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We teach skaters how to fall safely on protective pads so they never hurt themselves, how to stand up without slipping, and how to glide with parallel feet and controlled heel-brake stopping.
            </p>

            {/* Quick check bullets */}
            <div className="space-y-3 pt-1">
              {[
                "Zero prior experience required — ideal for complete beginners.",
                "Small group batching (max 6 students per coach) for gentle one-on-one attention.",
                "Structured 8-skill checklist with clear weekly milestones.",
                "Full gear check protocol (helmet, wrist, elbow, knee pads) at every session."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={openDemoModal}
                className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-blue-500/25 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Book Free Trial Class</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/6584258329?text=Hi%20DreamSkates!%20I'm%20interested%20in%20enrolling%20my%20child%20in%20Level%201."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all active:scale-95 text-center"
              >
                WhatsApp Coach
              </a>
            </div>

          </div>

          {/* REALISTIC PHOTO 1: LEARNING STAND UP & SAFE FALL */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-2xl bg-slate-100">
              <img 
                src="/level1-stand-fall.jpg" 
                alt="Child learning to stand and balance on inline skates in Singapore with protective gear" 
                className="w-full h-auto object-cover max-h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 block mb-1">
                  Ready Stance &amp; Balance
                </span>
                <h4 className="text-lg font-black uppercase italic">
                  Confidence Built Stride by Stride
                </h4>
                <p className="text-xs text-slate-200">
                  Smiling, protected, and fully confident on the wheels.
                </p>
              </div>
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-5 -left-4 sm:bottom-6 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-lg shadow-sm">
                ★
              </div>
              <div>
                <strong className="text-slate-900 font-black text-xs block">4.9 / 5.0 Rating</strong>
                <span className="text-[10px] text-slate-500 font-medium">Over 500+ Happy Kids</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: KIDS LEARN BEST THROUGH PLAY (WITH ACTION IMAGE)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
                <Gamepad2 className="w-4 h-4" />
                <span>Our Play-Based Pedagogy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-black uppercase italic tracking-tight text-white leading-[1.08]">
                Not Forgetting Games! <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
                  Kids Learn Best Through Play
                </span>
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
                Children don&apos;t build muscle memory by listening to dry technical lectures. They learn by chasing cones, weaving through safari circuits, laughing with friends, and competing in obstacle games.
              </p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                When a child is giggling, their anxiety vanishes. Natural balance takes over, falling turns into laughter, and skating skills are mastered 3x faster than traditional drills.
              </p>
            </div>

            {/* REALISTIC PHOTO 2: COACH & KIDS PLAYING CONE GAMES */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-4 border-amber-400/30 shadow-2xl">
                <img 
                  src="/level1-play-games.jpg" 
                  alt="Coach guiding kids on roller skates playing cone games in Singapore" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                    Active Game Time
                  </span>
                  <span className="text-xs font-bold text-white">
                    Slalom Safari &amp; Traffic Light Game Drills
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* 4 Games Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {games.map((game, i) => (
              <div 
                key={i} 
                className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl mb-3">{game.icon}</div>
                  <span className="inline-block px-2 py-0.5 rounded bg-white/20 text-white text-[9px] font-black uppercase tracking-wider mb-2">
                    {game.tag}
                  </span>
                  <h3 className="text-lg font-black uppercase italic text-white mb-1.5">
                    {game.name}
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed font-normal">
                    {game.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Effortless Muscle Memory</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PHOTO FEATURE: SWIZZLES & 11 ROLL GLIDE
          ========================================================================= */}
      <section className="py-16 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* REALISTIC PHOTO 3: FOCUSED BOY SWIZZLE GLIDE */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-xl bg-slate-100">
              <img 
                src="/level1-swizzle-glide.jpg" 
                alt="Young boy practicing swizzles and 11 roll glide on inline skates" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block">
                  Propulsion &amp; Gliding
                </span>
                <span className="text-sm font-bold text-white">
                  Swizzles (Lemons) &amp; 11-Roll Parallel Glide
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Edge Engagement Mechanics</span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight">
              Mastering Swizzles &amp; The 11 Roll
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Swizzles (also known as lemons or bubbles) teach children how to push without constantly picking their skates off the ground. By pushing their heels apart and pulling their toes together, kids unlock continuous forward momentum safely.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Combined with the 11-Roll parallel glide, young skaters develop symmetrical ankle posture, level shoulders, and smooth weight transfer on Singapore&apos;s smooth park surfaces.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <strong className="text-xs font-black text-slate-900 uppercase block mb-1">Inside Edge Push</strong>
                <p className="text-[11px] text-slate-500">Heels out, toes in, creating round bubble curves smoothly.</p>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <strong className="text-xs font-black text-slate-900 uppercase block mb-1">Parallel 11 Glide</strong>
                <p className="text-[11px] text-slate-500">Feet aligned like digits &apos;11&apos;, relaxed knees, riding momentum.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          DETAILED CURRICULUM: ALL 8 SKILLS TAUGHT IN LEVEL 1
          ========================================================================= */}
      <section className="py-16 sm:py-24 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Structured Step-by-Step Syllabus</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight mb-3">
            Everything We Teach in <span className="text-blue-600">Level 1</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Here is the complete syllabus our certified instructors teach across the 8 core modules in Level 1.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skills.map((skill, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-md hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                    Module {skill.number} · {skill.badge}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {skill.number}
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 uppercase italic tracking-tight mb-1.5 group-hover:text-blue-600 transition-colors">
                  {skill.title}
                </h3>

                <p className="text-xs font-bold text-blue-600 mb-2 italic">
                  {skill.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                  {skill.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-start gap-2 bg-slate-50 p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-700">
                  <strong className="text-slate-900 font-extrabold">Skill Outcome:</strong> {skill.keyTakeaway}
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* =========================================================================
          PROTECTIVE GEAR CHECKLIST
          ========================================================================= */}
      <section className="py-14 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-black uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Our Safety Standard</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tight">
                Mandatory Protective Gear
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                Safety isn&apos;t just about avoiding bumps — it gives children emotional confidence to explore balance without fear.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {[
                  "Certified Impact Helmet",
                  "Hard-Cap Wrist Guards",
                  "Cushioned Elbow Pads",
                  "High-Impact Knee Pads",
                  "Properly Sized Inline Skates",
                  "Thick Athletic Socks"
                ].map((gear, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{gear}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
              <span className="text-2xl block mb-2">🛼</span>
              <h4 className="text-base font-black uppercase italic text-white mb-1.5">
                Don&apos;t Own Gear Yet?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4 font-normal">
                Complimentary sanitized trial gear is provided for your child&apos;s first demo class. Our coaches will also professionally size your child.
              </p>
              <button
                onClick={openDemoModal}
                className="w-full py-3 px-5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                Book Class With Free Gear
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          LESSON FORMATS & OPTIONS (FROM FLYER - NO PRICING)
          ========================================================================= */}
      <section className="py-14 sm:py-20 container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 p-6 rounded-2xl bg-blue-50/80 border border-blue-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white">
                DreamSkates Academy
              </span>
              <span className="text-xs font-bold text-blue-900 flex items-center gap-1">
                📍 Jurong Lake Gardens Skate Park (S619617)
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
              Level 1 Lesson Options: <span className="text-blue-600">Private &amp; Group</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Duration of each Lesson is <strong>60 min</strong> (Trial: <strong>45 min</strong>). All skates and protective gear provided!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200 shadow-xs shrink-0">
            <div className="text-xs">
              <span className="font-extrabold text-slate-900 block">Coach Viv / Coach Leo</span>
              <a 
                href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20inquiring%20about%20Level%201%20lessons%20at%20Jurong%20Lake%20Gardens."
                target="_blank"
                rel="noopener noreferrer"
                className="font-black text-blue-600 hover:underline flex items-center gap-1"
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
                First-Timers
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                Trial Class (45min)
              </h4>
              <p className="text-xs text-blue-600 font-bold mb-2">All gear &amp; skates provided</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                1-on-1 trial to test balance, overcome fear on safe mats, and experience our play-based teaching.
              </p>
            </div>
            <button
              onClick={openDemoModal}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider text-center transition-all cursor-pointer shadow-xs"
            >
              Book Trial
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-blue-100 text-blue-800 mb-2 inline-block">
                Dedicated
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                1 PAX Private (8 Lessons)
              </h4>
              <p className="text-xs text-blue-600 font-bold mb-2">1 to 1 coaching · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                1-on-1 personal instruction with up to 4 cancellations permitted. Customized to student&apos;s exact pace.
              </p>
            </div>
            <a
              href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20interested%20in%201%20PAX%20Private%20Level%201%20lessons."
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
                Siblings &amp; Buddies
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                2 PAX / 3 PAX Private
              </h4>
              <p className="text-xs text-emerald-600 font-bold mb-2">2 to 3 students · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Share private coaching with siblings or friends. Includes up to 4 cancellations for flexible scheduling.
              </p>
            </div>
            <a
              href="https://wa.me/6584258329?text=Hi%20Coach%20Viv%20and%20Leo!%20I'm%20interested%20in%202%20PAX%20or%203%20PAX%20Level%201%20lessons."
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
                Team Spirit
              </span>
              <h4 className="text-base font-black uppercase italic text-slate-900 mb-1">
                Group Lessons (8 Lessons)
              </h4>
              <p className="text-xs text-cyan-700 font-bold mb-2">Max 5 students · 60 min</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Up to 5 students per group. Interactive games, peer motivation, obstacle courses, and teamwork.
              </p>
            </div>
            <button
              onClick={openDemoModal}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider text-center transition-all cursor-pointer shadow-xs"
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
          NEXT LEVEL TEASER: READY FOR LEVEL 2?
          ========================================================================= */}
      <section className="py-8 container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-black uppercase tracking-wider text-cyan-200">
              The Next Stage
            </span>
            <h4 className="text-xl sm:text-2xl font-black uppercase italic">
              Graduating from Level 1?
            </h4>
            <p className="text-xs text-white/90 max-w-md">
              Learn backward swizzles, slope T-stops, spin stops, and high-speed crossover turns in Level 2!
            </p>
          </div>

          <Link
            href="/programs/level-2"
            className="px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all shrink-0"
          >
            <span>Explore Level 2</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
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
            Level 1 FAQs for Parents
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
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-black text-xs sm:text-sm text-slate-900 uppercase italic tracking-tight hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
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
