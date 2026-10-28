"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  Award, 
  MapPin, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  Star
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

interface Coach {
  id: number;
  name: string;
  role: string;
  certification: string;
  experience: string;
  location: string;
  bio: string;
  image: string;
  skills: string[];
  rating: number;
}

const coachesData: Coach[] = [
  {
    id: 1,
    name: "Coach Marcus Tan",
    role: "Head Technical Coach",
    certification: "NROC Certified • SRSC Coach",
    experience: "8+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Specializes in explosive stride biomechanics, sprint pacing, and competitive SRSC rollercross agility drills.",
    image: "/4.webp",
    skills: ["Rollercross", "Speed Stride", "NROC Coach"],
    rating: 5.0,
  },
  {
    id: 2,
    name: "Coach Rachel Lim",
    role: "Junior Development Lead",
    certification: "NROC Certified • First Aid SG",
    experience: "6+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Patient and encouraging. An expert in turning hesitant kids (ages 4–10) into smiling, fearless gliders with zero tears.",
    image: "/15.webp",
    skills: ["Kids Foundations", "Fall Safety", "Balance Games"],
    rating: 5.0,
  },
  {
    id: 3,
    name: "Coach Daniel Teo",
    role: "Freestyle & Slalom Specialist",
    certification: "National Slalom Finalist • NROC Coach",
    experience: "7+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Master of rhythmic cone footwork, deep edge carving, cross-steps, and precision freestyle control.",
    image: "/11.webp",
    skills: ["Cone Slalom", "Edge Carving", "Parallel Slides"],
    rating: 4.9,
  },
  {
    id: 4,
    name: "Coach Cheryl Wong",
    role: "Adult Beginner Specialist",
    certification: "NROC Certified • Biomechanics",
    experience: "5+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Helps working adults and parents conquer balance anxiety with joint-friendly postures and smooth heel braking.",
    image: "/17.webp",
    skills: ["Adult Beginners", "Posture Ergonomics", "Heel Braking"],
    rating: 5.0,
  },
  {
    id: 5,
    name: "Coach Ryan Koh",
    role: "Agility & Urban Obstacle Coach",
    certification: "SRSC Circuit Coach • NROC Coach",
    experience: "6+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Trains skaters in emergency stopping, curb navigation, rapid directional shifts, and dynamic body control.",
    image: "/18.webp",
    skills: ["Powerslide", "Rapid Braking", "Urban Traversal"],
    rating: 4.9,
  },
  {
    id: 6,
    name: "Coach Kimberly Ng",
    role: "Foundations & Balance Coach",
    certification: "NROC Certified • Youth Sports SG",
    experience: "4+ Yrs Coaching",
    location: "Jurong Lake Gardens Hub",
    bio: "Focuses on proper ankle alignment, symmetric weight transfer, and confidence-building drills for young riders.",
    image: "/21.webp",
    skills: ["Weight Transfer", "Ankle Alignment", "Fun Drills"],
    rating: 5.0,
  },
];

export default function CoachCarousel() {
  const { openDemoModal } = useDemoModal();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Manual scroll buttons for precision navigation
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Double array for seamless continuous infinite marquee
  const marqueeCoaches = [...coachesData, ...coachesData];

  return (
    <section id="coaches" className="relative py-12 sm:py-16 bg-white font-sans overflow-hidden border-b border-slate-100">
      
      {/* Background subtle radial pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ 
          backgroundImage: "radial-gradient(#2563eb 1.5px, transparent 1.5px)", 
          backgroundSize: "32px 32px" 
        }} 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10 mb-8 sm:mb-10">
        
        {/* =========================================================================
            HEADER & CONTROLS ROW
            ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              <span>Certified Faculty • DreamSkates Singapore</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
              MEET OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">EXPERT COACHES</span>
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm md:text-base mt-2 font-normal leading-relaxed">
              NROC-certified coaches passionate about safety, biomechanics, and unlocking your true gliding potential.
            </p>
          </div>

          {/* Navigation Controls & Status Indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>1:5 Student-Coach Ratio</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                aria-label="Previous coaches"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Next coaches"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* =========================================================================
          CONTINUOUS MOVING CAROUSEL TRACK
          ========================================================================= */}
      <div className="relative w-full overflow-hidden">
        
        {/* Soft Left and Right Gradient Fade Edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-20" />

        {/* Outer scrolling container with manual drag / scroll fallback */}
        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto no-scrollbar scroll-smooth py-3 touch-pan-x"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Animated Marquee Flex Track */}
          <div className="coaches-track flex gap-5 sm:gap-6 w-max px-4 hover:[animation-play-state:paused]">
            {marqueeCoaches.map((coach, idx) => (
              <div 
                key={`${coach.id}-${idx}`} 
                className="w-[280px] sm:w-[320px] shrink-0"
              >
                <CoachCard coach={coach} onBook={openDemoModal} />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Subtle Bottom Trust Bar */}
      <div className="container mx-auto px-4 max-w-7xl mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs font-semibold text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          <span>All coaches certified in CPR/First Aid &amp; NROC Coaching Standards</span>
        </div>
        <button
          onClick={openDemoModal}
          className="text-blue-600 hover:text-blue-700 font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Book 1-Hour Trial Class ($40)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* CSS Animation for Continuous Smooth Motion */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes coachMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .coaches-track {
          animation: coachMarquee 42s linear infinite;
        }
        .coaches-track:hover {
          animation-play-state: paused;
        }
      `}} />

    </section>
  );
}

// -----------------------------------------------------------------------------
// INDIVIDUAL COACH CARD COMPONENT
// -----------------------------------------------------------------------------
function CoachCard({ coach, onBook }: { coach: Coach; onBook: () => void }) {
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 overflow-hidden shadow-[0_6px_25px_-10px_rgba(15,23,42,0.06)] hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col h-full group select-none">
      
      {/* Top Image Frame with Overlay Tags */}
      <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
        <Image
          src={coach.image}
          alt={coach.name}
          fill
          sizes="(max-width: 768px) 280px, 320px"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

        {/* Floating Top Certification Tag */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
            <Award className="w-3 h-3 text-cyan-300" />
            <span>{coach.certification}</span>
          </span>
        </div>

        {/* Rating Star Badge Top Right */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-slate-800 text-[10px] font-bold shadow-xs">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{coach.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Bottom Image Info: Name & Role */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5 z-10 text-white">
          <h4 className="text-base sm:text-lg font-black uppercase italic tracking-tight text-white leading-tight">
            {coach.name}
          </h4>
          <p className="text-cyan-200 text-[11px] font-semibold mt-0.5">
            {coach.role}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        
        {/* Experience & Location */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
          <span className="flex items-center gap-1 text-slate-700 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            <span>{coach.experience}</span>
          </span>
          <span className="flex items-center gap-1 truncate max-w-[140px] text-slate-600">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span className="truncate">{coach.location}</span>
          </span>
        </div>

        {/* Short Bio */}
        <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-3">
          {coach.bio}
        </p>

        {/* Skill Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {coach.skills.map((skill, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold tracking-wide"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Card Action Button */}
        <div className="pt-2 border-t border-slate-100">
          <button
            onClick={onBook}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/25 active:scale-95"
          >
            <span>Book with Coach</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
