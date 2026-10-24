"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Award, 
  Trophy, 
  Star, 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ExternalLink, 
  Sparkles, 
  Users, 
  Calendar, 
  Target, 
  Quote,
  Medal,
  Check
} from "lucide-react";
import InstructorsBanner from "@/components/ui/InstructorsBanner";
import CoachesBanner from "@/components/ui/CoachesBanner";
import TestimonialsSection from "@/components/testimonials-section";
import DemoBookingCTA from "@/components/demo-booking-cta";
import { useDemoModal } from "@/context/DemoContext";

interface InstructorsViewProps {
  bannerVariant?: "instructors" | "coaches";
}

interface CoachProfile {
  id: number;
  name: string;
  role: string;
  image: string;
  experience: string;
  students: string;
  certification: string;
  locations: string;
  rating: number;
  specializations: string[];
  bio: string;
  achievements: string[];
  quote: string;
}

const coachesList: CoachProfile[] = [
  {
    id: 1,
    name: "Coach Marcus Tan",
    role: "Head Technical Coach & Rollercross Lead",
    image: "/4.webp",
    experience: "8+ Years",
    students: "350+ Trained",
    certification: "ICP Level 2 Certified • SRSC Circuit Coach",
    locations: "East Coast Park Hub & Bishan Park",
    rating: 5.0,
    specializations: [
      "Rollercross Racing",
      "Explosive Stride Mechanics",
      "Sprint Pacing",
      "High-Speed Cornering"
    ],
    bio: "Specializing in competitive speed skating and rollercross obstacle agility, Coach Marcus has guided numerous young athletes through local club circuits and the Singapore Rollersports Championships (SRSC). He breaks down stride physics to eliminate wasted energy and build effortless speed.",
    achievements: [
      "Certified ICP Level 2 Instructor",
      "SRSC Rollercross Podium Coach",
      "CPR + AED & Sports First Aid SG Certified",
      "Lead Route Instructor for East Coast Park Clinics"
    ],
    quote: "Power in skating comes from precision biomechanics, not brute force. Master your edges first, and speed will follow naturally."
  },
  {
    id: 2,
    name: "Coach Rachel Lim",
    role: "Junior Development Lead & Safe-Fall Specialist",
    image: "/15.webp",
    experience: "6+ Years",
    students: "400+ Trained",
    certification: "ICP Certified • Youth First Aid SG",
    locations: "Bishan Park Hub & Clementi",
    rating: 5.0,
    specializations: [
      "Toddlers & Kids (Ages 4–10)",
      "Zero-Fear Fall Drills",
      "Balance Games",
      "Confidence Building"
    ],
    bio: "Renowned for her boundless enthusiasm and gentle patience, Coach Rachel specializes in eliminating balance anxiety for early skaters. Her game-based syllabus transforms hesitant first-timers into smiling, eager gliders within single sessions.",
    achievements: [
      "ICP Certified International Instructor",
      "Specialist in Early Childhood Sports Development",
      "Author of DreamSkates 'Zero Tears' Fall Protocol",
      "Over 400 Children Guided with 100% Safety Record"
    ],
    quote: "When a child discovers that falling doesn't hurt when done right, fear vanishes and pure athletic joy takes over."
  },
  {
    id: 3,
    name: "Coach Daniel Teo",
    role: "Freestyle & Cone Slalom Specialist",
    image: "/11.webp",
    experience: "7+ Years",
    students: "250+ Trained",
    certification: "National Slalom Finalist • ICP Level 1",
    locations: "Jurong Lake Gardens Hub",
    rating: 4.9,
    specializations: [
      "Cone Slalom Footwork",
      "Deep Edge Carving",
      "Cross-Steps & Spins",
      "Parallel Slides"
    ],
    bio: "An accomplished freestyle slalom competitor in Singapore, Coach Daniel coaches skaters on intricate cone routines, rhythm, and body isolation. He turns skating into an expressive, flowing art form with surgical footwork precision.",
    achievements: [
      "Singapore National Slalom Finalist",
      "ICP Level 1 Certified Instructor",
      "Advanced Artistic Footwork & Slide Coach",
      "Judge & Mentor at Singapore Youth Rollersports Meets"
    ],
    quote: "Slalom isn't just about speed; it's about rhythm, musicality, and ultimate spatial control on wheels."
  },
  {
    id: 4,
    name: "Coach Cheryl Wong",
    role: "Adult Beginner & Ergonomic Gliding Specialist",
    image: "/17.webp",
    experience: "5+ Years",
    students: "200+ Trained",
    certification: "ICP Certified • Sports Biomechanics",
    locations: "East Coast Park & Clementi",
    rating: 5.0,
    specializations: [
      "Adult Beginner Batches",
      "Joint-Friendly Posture",
      "Heel Braking Mastery",
      "PCN Cruising & Commuting"
    ],
    bio: "Coach Cheryl champions active adult lifestyle skating across Singapore's Park Connector Network (PCN). She specializes in helping working professionals and parents gain flawless stability, low-impact cardio stamina, and smooth stopping control.",
    achievements: [
      "Certified ICP Inline Instructor",
      "Sports Biomechanics & Ergonomics Specialist",
      "Organizer of Singapore PCN Community Glides",
      "100% Success Rate with Adult Balance Hesitancy"
    ],
    quote: "You are never too old to glide. With ergonomic posture and certified techniques, balance becomes second nature."
  },
  {
    id: 5,
    name: "Coach Ryan Koh",
    role: "Agility, Pumptrack & Rapid Braking Lead",
    image: "/18.webp",
    experience: "6+ Years",
    students: "280+ Trained",
    certification: "SRSC Circuit Coach • Advanced ICP",
    locations: "Bishan Park & Jurong Hubs",
    rating: 4.9,
    specializations: [
      "Powerslide & T-Stop",
      "Pumptrack Flow",
      "Obstacle Clearance",
      "Urban Traversal"
    ],
    bio: "Coach Ryan prepares intermediate and advanced skaters for dynamic urban terrains. His lessons emphasize rapid reaction stopping, slope descents, bank navigation, and dynamic body control for skaters looking to challenge themselves.",
    achievements: [
      "SRSC Circuit Coach & Competitor",
      "Advanced Urban Traversal Specialist",
      "CPR + AED Certified First Responder",
      "Designer of the DreamSkates Rollercross Obstacle Track"
    ],
    quote: "Control is the true definition of speed. When you know you can stop instantly, you can skate anywhere with confidence."
  },
  {
    id: 6,
    name: "Coach Kimberly Ng",
    role: "Core Stability & Alignment Coach",
    image: "/21.webp",
    experience: "4+ Years",
    students: "180+ Trained",
    certification: "ICP Level 1 • Youth Sports SG",
    locations: "Clementi Sports Hub & NTU Campus Group",
    rating: 5.0,
    specializations: [
      "Ankle Alignment",
      "Weight Transfer Symmetry",
      "Fluid Pacing",
      "Foundational Posture"
    ],
    bio: "Focusing on the foundational anatomy of skating, Coach Kimberly prevents common beginner pronation habits and develops seamless push-glide transitions for students of all ages and backgrounds.",
    achievements: [
      "ICP Level 1 Certified Instructor",
      "Youth Sports SG Certified Coach",
      "Campus Skate Mentor at NTU Singapore",
      "Biomechanics & Ankle Strengthening Specialist"
    ],
    quote: "Build rock-solid alignment from day one, and balance and speed will follow naturally."
  }
];

export default function InstructorsView({ bannerVariant = "instructors" }: InstructorsViewProps) {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 pb-16 font-sans">
      
      {/* =======================================================================
          1. PAGE HERO BANNER
          ======================================================================= */}
      {bannerVariant === "coaches" ? <CoachesBanner /> : <InstructorsBanner />}

      <main className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10 pt-10 sm:pt-16">
        
        {/* =======================================================================
            2. FOUNDER PROFILE (FEATURED PROMINENTLY AT THE TOP)
            ======================================================================= */}
        <section id="founder-profile" className="mb-16 sm:mb-24">
          
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              <span>Founder & Academy Director • Singapore</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
              MEET OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">FOUNDER</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              The athletic inspiration and leadership behind DreamSkates Academy Singapore.
            </p>
          </div>

          {/* Grand Founder Feature Card */}
          <div className="bg-white rounded-3xl lg:rounded-[2.5rem] shadow-xl border border-slate-200/80 overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-8 lg:p-12">
              
              {/* Founder Image (5 Columns) */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-slate-900 shadow-2xl border-4 border-white group">
                  <Image
                    src="/vivien-siow.png"
                    alt="Vivien Siow - Founder of DreamSkates Academy Singapore"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Overlaid Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/90 backdrop-blur-md text-[11px] font-black uppercase tracking-wider text-white mb-2 shadow-sm">
                      <CheckCircle2 className="w-3 h-3 text-cyan-300" />
                      <span>Founder & Owner</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-white leading-tight">
                      Vivien Siow
                    </h3>
                    <p className="text-cyan-200 text-xs sm:text-sm font-semibold flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>DreamSkates Academy • Singapore</span>
                    </p>
                  </div>
                </div>

                {/* Floating Athlete Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                    <span>The Rink Adult Skater of the Month</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
                    <Award className="w-3.5 h-3.5 text-blue-600" />
                    <span>National Podium Figure Skater</span>
                  </span>
                </div>
              </div>

              {/* Founder Narrative (7 Columns) */}
              <div className="lg:col-span-7 space-y-5">
                
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                    🇸🇬 Singapore Registered Academy
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100">
                    UEN: 53497280B
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight uppercase italic leading-tight">
                    Vivien Siow
                  </h3>
                  <p className="text-blue-600 font-bold text-base sm:text-lg mt-0.5">
                    Owner & Founder, DreamSkates Academy Singapore
                  </p>
                </div>

                <div className="space-y-3.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    As an accomplished competitive adult figure skater in Singapore with podium finishes in the 
                    <strong className="text-slate-900 font-semibold"> Singapore National Figure Skating Championships</strong> and the 
                    <strong className="text-slate-900 font-semibold"> Singapore Adult Figure Skating Competition</strong>, Vivien Siow established DreamSkates Academy out of a passion for athletic discipline, precision biomechanics, and outdoor agility.
                  </p>
                  <p>
                    Honored as <strong className="text-slate-900 font-semibold">"Adult Skater of the Month"</strong> by <em>The Rink</em>, she founded DreamSkates to provide Singapore’s youth, teenagers, and adult learners with a structured, encouraging environment backed by international ICP coaching standards and zero-fear fall safety protocols.
                  </p>
                </div>

                {/* Personal Quote */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50/90 to-sky-50/60 border border-blue-100/90 shadow-2xs relative">
                  <Quote className="absolute top-3 right-3 w-8 h-8 text-blue-200 pointer-events-none" />
                  <p className="text-slate-800 text-sm sm:text-base font-medium italic leading-relaxed relative z-10">
                    “Skating is not just about moving fast on wheels; it is about conquering fear, discovering natural balance, and unlocking self-belief that empowers you for life.”
                  </p>
                  <div className="mt-2.5 text-xs font-black uppercase tracking-wider text-blue-700">
                    — Vivien Siow, Founder
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                  <button
                    onClick={openDemoModal}
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-6 py-3 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Book Trial Class</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="https://sg.linkedin.com/in/viviensiow"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-[#0077b5] text-slate-700 hover:text-white border border-slate-200 hover:border-[#0077b5] text-xs sm:text-sm font-bold tracking-wide transition-all group cursor-pointer shadow-xs"
                  >
                    <svg className="w-4 h-4 fill-current group-hover:text-white text-[#0077b5] transition-colors" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </a>
                </div>

              </div>

            </div>
          </div>

        </section>

        {/* =======================================================================
            3. COACHES PROFILES: BIGGER, ONE FULL ROW PER COACH
            ======================================================================= */}
        <section id="coaches-list" className="mb-16 sm:mb-24">
          
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider mb-3">
              <Users className="w-3.5 h-3.5 text-blue-600" />
              <span>Certified Faculty Members</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
              COACHING <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">FACULTY</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Discover each instructor's background, core specialties, and coaching philosophy across Singapore.
            </p>
          </div>

          {/* Stack of Big One-Per-Row Coach Cards */}
          <div className="space-y-10 sm:space-y-12">
            {coachesList.map((coach, index) => {
              const isEven = index % 2 === 1;

              return (
                <div
                  key={coach.id}
                  className="bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl border border-slate-200/80 overflow-hidden hover:border-blue-200 transition-all duration-300"
                >
                  <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center p-5 sm:p-8 lg:p-10">
                    
                    {/* COACH IMAGE (4 or 5 Columns, alternating for rich rhythm on desktop) */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[4/5] max-h-[440px] bg-slate-900 shadow-xl border-4 border-slate-50 group">
                        <Image
                          src={coach.image}
                          alt={coach.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 420px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />

                        {/* Top Rating Badge */}
                        <div className="absolute top-4 right-4 z-10">
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-xs font-black shadow-md">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{coach.rating.toFixed(1)}</span>
                          </span>
                        </div>

                        {/* Top Certification Pill */}
                        <div className="absolute top-4 left-4 z-10">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/95 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                            <ShieldCheck className="w-3 h-3 text-cyan-300" />
                            <span>{coach.certification.split('•')[0].trim()}</span>
                          </span>
                        </div>

                        {/* Bottom Overlay Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
                          <h3 className="text-2xl font-black uppercase italic tracking-tight text-white leading-tight">
                            {coach.name}
                          </h3>
                          <p className="text-cyan-200 text-xs font-semibold mt-1">
                            {coach.role}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* COACH EXTENDED DETAILS (7 Columns) */}
                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      
                      {/* Name & Title */}
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100">
                            {coach.certification}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase italic leading-tight">
                          {coach.name}
                        </h3>
                        <p className="text-blue-600 font-bold text-sm sm:text-base mt-0.5">
                          {coach.role}
                        </p>
                      </div>

                      {/* Bio */}
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                        {coach.bio}
                      </p>

                      {/* 4-Box Key Stats Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                          <Calendar className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                          <div className="text-xs font-black text-slate-900">{coach.experience}</div>
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Experience</div>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                          <Users className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                          <div className="text-xs font-black text-slate-900">{coach.students}</div>
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Students</div>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-center col-span-2">
                          <MapPin className="w-4 h-4 text-cyan-600 mx-auto mb-1" />
                          <div className="text-xs font-bold text-slate-900 truncate">{coach.locations}</div>
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Training Grounds</div>
                        </div>
                      </div>

                      {/* Specialization Tags */}
                      <div>
                        <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-blue-600" />
                          <span>Core Specializations</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {coach.specializations.map((spec, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-lg bg-blue-50/70 border border-blue-200/60 text-blue-800 text-xs font-bold"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Achievements Bullet Points */}
                      <div>
                        <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <Medal className="w-3.5 h-3.5 text-amber-500" />
                          <span>Credentials & Benchmarks</span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700">
                          {coach.achievements.map((ach, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span className="font-medium">{ach}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quote Strip */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border-l-4 border-blue-600 text-slate-700 text-xs sm:text-sm italic font-medium leading-relaxed">
                        &ldquo;{coach.quote}&rdquo;
                      </div>

                      {/* Action Button */}
                      <div className="pt-2">
                        <button
                          onClick={openDemoModal}
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>Book Session with {coach.name.split(' ')[1] || coach.name}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </section>

        {/* =======================================================================
            4. WHY TRAIN WITH DREAMS KATES INSTRUCTORS (TRUST CARDS)
            ======================================================================= */}
        <section className="mb-16 sm:mb-20 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-lg">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
              THE DREAMS KATES COACHING STANDARD
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              Every instructor is certified, background-checked, and committed to your safety and continuous progress.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-900 uppercase">ICP Certified Standards</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Adhering to international Inline Certification Program safety benchmarks, stride mechanics, and progressive step levels.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-900 uppercase">Small 1:5 Student Ratios</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Personalized focus on each skater’s weight distribution, ankle alignment, and stopping confidence without waiting in line.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                <Trophy className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-900 uppercase">Competition & PCN Ready</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                From weekend recreational cruising on Singapore's PCNs to competitive podium training at the SRSC Rollercross circuit.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* =======================================================================
          5. SOCIAL PROOF & FINAL CTA (MATCHING OTHER PAGES)
          ======================================================================= */}
      <TestimonialsSection />
      <DemoBookingCTA />

    </div>
  );
}
