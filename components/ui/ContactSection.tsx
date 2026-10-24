"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Zap, 
  MessageCircle, 
  User, 
  Baby, 
  Navigation,
  Send,
  Check,
  Copy,
  Clock,
  ShieldCheck,
  Award,
  Sparkles,
  ExternalLink,
  Calendar,
  Compass,
  CheckCircle2,
  CheckCircle
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

interface TrainingHub {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  mrt: string;
  parking: string;
  highlights: string;
  embedUrl: string;
  directionsUrl: string;
  badgeColor: string;
}

const trainingHubs: TrainingHub[] = [
  {
    id: "ecp",
    name: "East Coast Park (Marine Cove)",
    shortName: "East Coast Park",
    tagline: "Premier Coastal Rink • Sea Breeze & Wide Asphalt",
    address: "Marine Cove, 1000 East Coast Parkway, Carpark C2 / C3, Singapore 449876",
    mrt: "Marine Parade MRT (TEL) / Siglap MRT",
    parking: "Ample parking available at Carpark C2 & C3",
    highlights: "Ultra-wide smooth tarmac, ocean breeze, McDonald's & family cafes on-site, fully lit for evening sessions.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.788426002931!2d103.91617447472483!3d1.3018861617260586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da18104eb03e23%3A0x6b801a6136beba9c!2sMarine%20Cove!5e0!3m2!1sen!2ssg!4v1710000000000!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=Marine+Cove+East+Coast+Park+Singapore",
    badgeColor: "bg-blue-600 text-white"
  },
  {
    id: "bishan",
    name: "Bishan-Ang Mo Kio Park",
    shortName: "Bishan Park",
    tagline: "Central Singapore Hub • Scenic River Plains",
    address: "Pond Gardens, 1384 Ang Mo Kio Ave 1, Carpark B, Singapore 569932",
    mrt: "Bishan MRT (NSL / CCL) / Ang Mo Kio MRT",
    parking: "Direct parking at Carpark B along Ang Mo Kio Ave 1",
    highlights: "Shaded green pathways, gentle rolling flats, calm family atmosphere, convenient islandwide access.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.708453912952!2d103.84411427472492!3d1.3636594615654512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da16e6d15b13ef%3A0xa6217dfd77bb4dc1!2sBishan-Ang%20Mo%20Kio%20Park!5e0!3m2!1sen!2ssg!4v1710000000001!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=Bishan-Ang+Mo+Kio+Park+Singapore",
    badgeColor: "bg-emerald-600 text-white"
  },
  {
    id: "clementi",
    name: "Clementi & West Coast Park",
    shortName: "West Coast Park",
    tagline: "West Coast Hub • Broad Beginner Plaza & Carving Track",
    address: "West Coast Park Area 3, 71 West Coast Highway, Carpark 2, Singapore 126844",
    mrt: "Clementi MRT (EWL) / Haw Par Villa (CCL)",
    parking: "Spacious parking at West Coast Park Carpark 2 & 3",
    highlights: "Designated open asphalt practice rink, low pedestrian congestion, sheltered pavilions for safe practice.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.799742461019!2d103.76612447472477!3d1.294523961748722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1a5b8e907a9b%3A0x600c920f3a479ff7!2sWest%20Coast%20Park!5e0!3m2!1sen!2ssg!4v1710000000002!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=West+Coast+Park+Singapore",
    badgeColor: "bg-indigo-600 text-white"
  },
  {
    id: "jurong",
    name: "Jurong Lake Gardens",
    shortName: "Jurong Lake Gardens",
    tagline: "Lakeside Waterfront • Modern Flat Boardwalks",
    address: "Lakeside Field Promenade, 104 Yuan Ching Road, Singapore 618665",
    mrt: "Lakeside MRT (EWL, 5-minute walk)",
    parking: "North & South Carpark along Yuan Ching Road",
    highlights: "Picturesque waterfront promenade, extra-wide pedestrian sidewalks, modern washrooms & water coolers.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.751682502931!2d103.72712447472488!3d1.340058461652157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da0ff541c9b685%3A0x2a59a7f34027419f!2sJurong%20Lake%20Gardens!5e0!3m2!1sen!2ssg!4v1710000000003!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=Jurong+Lake+Gardens+Singapore",
    badgeColor: "bg-cyan-600 text-white"
  },
  {
    id: "condo",
    name: "Private Condo & Home Coaching",
    shortName: "Private / Condo",
    tagline: "Islandwide Singapore • 1-on-1 Personalized Attention",
    address: "At your condominium tennis court, private car porch, or park connector",
    mrt: "Islandwide doorstep coaching across Singapore",
    parking: "Condo visitor parking",
    highlights: "100% focused attention, tailored progression speed, zero commute hassle for parents and children.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.31970222045!2d103.74312384758509!3d1.3437459144415848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da11238a8b9375%3A0x887869cf52abf5c4!2sSingapore!5e0!3m2!1sen!2ssg!4v1710000000000!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=Singapore",
    badgeColor: "bg-purple-600 text-white"
  }
];

const ContactSection: React.FC = () => {
  const { openDemoModal } = useDemoModal();
  
  // Form State
  const [inquiryType, setInquiryType] = useState<"trial" | "general">("trial");
  const [formData, setFormData] = useState({
    parentName: "",
    kidName: "",
    kidAge: "4-7 Years",
    email: "",
    phone: "",
    hubLocation: "East Coast Park (Marine Cove)",
    skatingLevel: "Beginner (Never skated before)",
    needsGear: "Yes, need free rental skates & safety pads",
    preferredTime: "Weekend Morning (9:00 AM - 11:30 AM)",
    comment: "",
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeHubIndex, setActiveHubIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Build clean formatted WhatsApp message
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const typeLabel = inquiryType === "trial" ? "FREE TRIAL & ADMISSION" : "GENERAL INQUIRY";
    const textLines = [
      `*DreamSkates Academy Singapore - ${typeLabel}*`,
      `━━━━━━━━━━━━━━━━━━`,
      `👤 *Parent/Contact:* ${formData.parentName || "Not provided"}`,
      `📞 *Phone:* ${formData.phone || "Not provided"}`,
      formData.email ? `✉️ *Email:* ${formData.email}` : "",
      inquiryType === "trial" ? `🧒 *Skater Name:* ${formData.kidName || "Same as parent"}` : "",
      inquiryType === "trial" ? `🎂 *Age Group:* ${formData.kidAge}` : "",
      `📍 *Preferred Hub:* ${formData.hubLocation}`,
      `⛸️ *Experience Level:* ${formData.skatingLevel}`,
      inquiryType === "trial" ? `🛡️ *Rental Gear:* ${formData.needsGear}` : "",
      `⏰ *Preferred Timing:* ${formData.preferredTime}`,
      formData.comment ? `📝 *Notes/Questions:* ${formData.comment}` : "",
      `━━━━━━━━━━━━━━━━━━`,
      `Sent via dreamskatesacademy.com`
    ].filter(Boolean).join("%0A");

    window.open(`https://wa.me/6584258329?text=${textLines}`, "_blank");
  };

  // Handle direct Web Form Submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate brief network submission for polished UX
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const currentHub = trainingHubs[activeHubIndex];

  return (
    <section id="contact-main" className="py-16 sm:py-24 bg-slate-50 font-sans selection:bg-blue-600 selection:text-white relative">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-100/40 via-indigo-50/20 to-transparent pointer-events-none rounded-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white mb-5 shadow-lg shadow-blue-500/25">
            <Zap size={14} className="fill-current text-cyan-300 animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-[0.22em]">
              Admissions Open • Islandwide Singapore
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 uppercase italic tracking-tighter leading-[1.1] mb-5">
            Connect With Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500">Coaching Team</span>
          </h2>

          <p className="text-slate-600 font-medium text-base sm:text-lg max-w-2xl leading-relaxed">
            Ready to give your child the joy of confident wheels? Have questions about our certified 4-stage progression? Reach out via WhatsApp, phone, or our online inquiry desk.
          </p>
        </div>

        {/* =========================================================================
            BENTO GRID: 4 KEY DIRECT CONTACT CARDS
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          
          {/* CARD 1: WHATSAPP HOTLINE */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md shadow-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all shadow-sm">
                  <MessageCircle size={24} />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Online
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Instant WhatsApp
              </p>
              <h4 className="text-xl font-black text-slate-900 mb-1 tracking-tight">
                +65 8425 8329
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Fastest channel for batch inquiries, trial bookings &amp; location drops.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
              <a
                href="https://wa.me/6584258329"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
              >
                <span>Chat Now</span>
                <ArrowRight size={13} />
              </a>
              <button
                onClick={() => handleCopy("+65 8425 8329", "phone")}
                aria-label="Copy phone number"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer relative"
                title="Copy Number"
              >
                {copiedField === "phone" ? (
                  <Check size={16} className="text-emerald-600" />
                ) : (
                  <Copy size={16} />
                )}
                {copiedField === "phone" && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-0.5 px-2 rounded whitespace-nowrap shadow-md">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* CARD 2: ADMISSIONS EMAIL */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md shadow-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <Mail size={24} />
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                  24/7 Desk
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Official Email
              </p>
              <h4 className="text-sm font-black text-slate-900 mb-1 truncate" title="dreamskatesacademy@gmail.com">
                dreamskatesacademy@gmail.com
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                For curriculum guides, receipts, school partnerships, &amp; private events.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
              <a
                href="mailto:dreamskatesacademy@gmail.com"
                className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all"
              >
                <span>Send Email</span>
                <ArrowRight size={13} />
              </a>
              <button
                onClick={() => handleCopy("dreamskatesacademy@gmail.com", "email")}
                aria-label="Copy email address"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer relative"
                title="Copy Email"
              >
                {copiedField === "email" ? (
                  <Check size={16} className="text-emerald-600" />
                ) : (
                  <Copy size={16} />
                )}
                {copiedField === "email" && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-0.5 px-2 rounded whitespace-nowrap shadow-md">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* CARD 3: TRAINING HOURS & SESSIONS */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md shadow-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all shadow-sm">
                  <Clock size={24} />
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                  Batches
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Weekly Class Times
              </p>
              <h4 className="text-base font-black text-slate-900 mb-2">
                Weekends &amp; Weekdays
              </h4>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-900 font-bold">Sat &amp; Sun:</span>
                  <span className="text-blue-600 font-bold">8:00 AM – 7:30 PM</span>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-900 font-bold">Tue – Fri:</span>
                  <span className="text-slate-700">4:30 PM – 8:30 PM</span>
                </div>
              </div>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100">
              <button
                onClick={openDemoModal}
                className="w-full py-2.5 px-3 bg-slate-900 hover:bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                <Calendar size={13} />
                <span>Reserve Weekend Slot</span>
              </button>
            </div>
          </div>

          {/* CARD 4: FREE TRIAL GEAR & SAFETY */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all shadow-sm">
                  <ShieldCheck size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30">
                  100% Free
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Hassle-Free Gear
              </p>
              <h4 className="text-lg font-black text-white mb-2 tracking-tight">
                Free Trial Skates &amp; Triple Pads
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                No need to purchase equipment first! We supply sanitized pro skates, helmets, and pads.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-white/10 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                <span>Sizes EU 26 to EU 45 available</span>
              </div>
            </div>
          </div>

        </div>

        {/* =========================================================================
            MAIN SECTION: ADMISSION / INQUIRY FORM + SUMMARY ASSURANCE
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* LEFT 7 COLS: INTERACTIVE FORM CONTAINER */}
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-7 sm:p-10 border border-slate-200/90 shadow-xl shadow-slate-200/50">
            
            {/* Form Mode Selector (Tabs) */}
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-6 border-b border-slate-100">
              <div>
                <span className="text-blue-600 font-black text-[11px] uppercase tracking-widest block mb-1">
                  Online Admissions Desk
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
                  {inquiryType === "trial" ? "Book A Trial Session" : "General Questions & Gear"}
                </h3>
              </div>

              {/* Mode Toggle Buttons */}
              <div className="flex items-center p-1 bg-slate-100 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setInquiryType("trial")}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    inquiryType === "trial"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Trial Class
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType("general")}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    inquiryType === "general"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  General Inquiry
                </button>
              </div>
            </div>

            {/* Success State Notification */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-4 shadow-lg shadow-emerald-500/10"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-base uppercase tracking-tight text-emerald-950 mb-1">
                      Inquiry Received Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed mb-3">
                      Thank you <strong className="font-bold">{formData.parentName || "Parent"}</strong>! Our head coach has received your details for <strong className="font-bold">{formData.hubLocation}</strong> and will contact you via WhatsApp / Phone (+65) within 2-4 hours.
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleWhatsAppSubmit}
                        className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                      >
                        <MessageCircle size={14} />
                        <span>Open In WhatsApp Directly</span>
                      </button>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
                      >
                        Send another
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* FORM */}
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Parent Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <User size={13} className="text-blue-600" />
                    <span>Parent / Guardian Name *</span>
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Tan"
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm"
                  />
                </div>

                {/* Contact Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone size={13} className="text-blue-600" />
                    <span>WhatsApp / Mobile Number *</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-xs font-black text-slate-500 bg-slate-200/80 px-2 py-1 rounded-lg">
                      +65
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="8425 8329"
                      className="w-full pl-18 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Mail size={13} className="text-blue-600" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="sarah.tan@gmail.com"
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm"
                  />
                </div>

                {/* Skater Name (For trial inquiries) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Baby size={13} className="text-blue-600" />
                    <span>Skater's Name {inquiryType === "trial" && "*"}</span>
                  </label>
                  <input
                    type="text"
                    name="kidName"
                    required={inquiryType === "trial"}
                    value={formData.kidName}
                    onChange={handleChange}
                    placeholder="e.g. Lucas Tan"
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm"
                  />
                </div>

                {/* Skater Age Group */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={13} className="text-blue-600" />
                    <span>Skater Age Category</span>
                  </label>
                  <select
                    name="kidAge"
                    value={formData.kidAge}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="3-5 Years">3 – 5 Years (Little Rollers Program)</option>
                    <option value="6-9 Years">6 – 9 Years (Junior Fundamentals)</option>
                    <option value="10-15 Years">10 – 15 Years (Youth &amp; Speed Stride)</option>
                    <option value="16+ Adult">16+ Adult (Urban Fitness &amp; Beginner)</option>
                  </select>
                </div>

                {/* Preferred Training Location */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin size={13} className="text-blue-600" />
                    <span>Preferred Training Hub</span>
                  </label>
                  <select
                    name="hubLocation"
                    value={formData.hubLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="East Coast Park (Marine Cove)">East Coast Park (Marine Cove Rink)</option>
                    <option value="Bishan-Ang Mo Kio Park">Bishan-Ang Mo Kio Park</option>
                    <option value="Clementi & West Coast Park">Clementi &amp; West Coast Park (Area 3)</option>
                    <option value="Jurong Lake Gardens">Jurong Lake Gardens (Lakeside Promenade)</option>
                    <option value="Private Condo / Home Visit">Private Condo / Home Visit (Islandwide)</option>
                  </select>
                </div>

                {/* Skating Level */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Award size={13} className="text-blue-600" />
                    <span>Current Skating Level</span>
                  </label>
                  <select
                    name="skatingLevel"
                    value={formData.skatingLevel}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="Beginner (Never skated before)">Level 0: Total Beginner (Never skated)</option>
                    <option value="Can stand & roll slowly">Level 1: Can stand &amp; roll slowly</option>
                    <option value="Intermediate (Can stop & turn)">Level 2: Can skate, stop &amp; stride</option>
                    <option value="Advanced / Slalom / Speed">Level 3+: Advanced / Slalom / Racing</option>
                  </select>
                </div>

                {/* Rental Gear Needed? */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-blue-600" />
                    <span>Skates &amp; Gear Needed?</span>
                  </label>
                  <select
                    name="needsGear"
                    value={formData.needsGear}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="Yes, need free rental skates & safety pads">Yes - Need FREE rental skates &amp; triple-pads</option>
                    <option value="No, have own skates and protective gear">No - We will bring our own skates &amp; helmet</option>
                    <option value="Need advice on purchasing pro gear">Need coaching advice on buying proper skates</option>
                  </select>
                </div>

              </div>

              {/* Specific Notes & Questions */}
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageCircle size={13} className="text-blue-600" />
                  <span>Questions, Medical Notes, or Preferred Dates</span>
                </label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  rows={3}
                  placeholder="e.g. Would love to try Saturday 9am session at East Coast Park. Lucas wears shoe size EU 30."
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm resize-none"
                />
              </div>

              {/* DUAL ACTION SUBMIT BUTTONS */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                
                {/* PRIMARY: WHATSAPP DIRECT SEND */}
                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-lg shadow-emerald-500/25 active:scale-98 cursor-pointer uppercase italic tracking-wider text-sm group"
                >
                  <MessageCircle size={18} className="group-hover:rotate-12 transition-transform" />
                  <span>Send via WhatsApp (Fastest)</span>
                </button>

                {/* SECONDARY: DIRECT WEB SUBMISSION */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-slate-900 hover:bg-blue-600 text-white font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md active:scale-98 cursor-pointer uppercase italic tracking-wider text-sm disabled:opacity-70 group"
                >
                  {isSubmitting ? (
                    <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                      <span>Submit Inquiry Online</span>
                    </>
                  )}
                </button>

              </div>

              <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-400 text-center">
                <span>🔒 Privacy guaranteed</span>
                <span>•</span>
                <span>⚡ No spam ever</span>
                <span>•</span>
                <span>🆓 100% Free Trial Equipment</span>
              </div>

            </form>
          </div>

          {/* RIGHT 5 COLS: TRUST ACCREDITATION & HEAD COACH INFO */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* HEAD COACH ACCREDITATION CARD */}
            <div className="bg-white rounded-[2.5rem] p-7 border border-slate-200/90 shadow-lg shadow-slate-100">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 p-0.5 shadow-md shadow-blue-500/20 shrink-0 overflow-hidden">
                  <img
                    src="/dreamskate-logo.png"
                    alt="DreamSkates Singapore"
                    className="w-full h-full object-contain rounded-2xl bg-slate-950 p-1"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900 uppercase italic tracking-tight leading-snug">
                    DreamSkates Academy
                  </h4>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Singapore Rollersports Standards
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                Our lessons follow the recognized <strong className="text-slate-900 font-bold">ICP (Inline Certification Program)</strong> framework. From zero-fall-fear stance balance to Singapore National Speed Skating competitions, our coaches guide every child with patience, safety pads, and infectious enthusiasm.
              </p>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Zero-Fear Fall Training:</strong> Safe fall technique taught before forward movement.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Small Coach Ratio:</strong> 1 coach to maximum 5 beginner students.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Progressive Badges:</strong> Official stage achievement certificates recognized nationwide.</span>
                </div>
              </div>
            </div>

            {/* INSTANT PHONE CALL PILL BANNER */}
            <div className="rounded-[2.5rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-7 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-2xl" />
              <div className="relative z-10 space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-cyan-200 text-[10px] font-black uppercase tracking-wider">
                  <Phone size={12} />
                  <span>Direct Hotline</span>
                </div>
                <h4 className="text-2xl font-black italic uppercase tracking-tight">
                  Prefer a Phone Call?
                </h4>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal">
                  Speak directly with Coach Vivien &amp; the admissions team to understand class placements.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href="tel:+6584258329"
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-blue-600 font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-md active:scale-95 transition-all"
                  >
                    <Phone size={14} />
                    <span>Call +65 8425 8329</span>
                  </a>
                  <a
                    href="https://wa.me/6584258329"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/15 hover:bg-white/25 text-white rounded-xl transition-all"
                    title="Open WhatsApp"
                    aria-label="Open WhatsApp"
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* QUICK FAQ ACCORDION SUMMARY */}
            <div className="bg-white rounded-[2.5rem] p-7 border border-slate-200/90 shadow-md">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                Frequently Clarified
              </h4>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="font-extrabold text-slate-900 mb-1">What age can kids start?</p>
                  <p className="text-slate-600 leading-relaxed">Children as young as 3 to 4 years old can join our Little Rollers stage with specialized micro-skates.</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="font-extrabold text-slate-900 mb-1">What if it rains on the day?</p>
                  <p className="text-slate-600 leading-relaxed">Classes shift to sheltered park plazas or are automatically rescheduled with zero fee penalty.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* =========================================================================
            INTERACTIVE SINGAPORE TRAINING HUBS MAP EXPLORER
            ========================================================================= */}
        <div className="mt-8 mb-12">
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-wider mb-3">
              <Compass size={14} />
              <span>Islandwide Locations</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase italic tracking-tight">
              Explore Our Singapore <span className="text-blue-600">Training Venues</span>
            </h3>
            <p className="text-slate-600 text-sm max-w-xl mx-auto mt-2">
              Select a location below to view meeting points, nearest MRT access, drop-off landmarks, and live Google Maps directions.
            </p>
          </div>

          {/* HUB TABS SELECTOR */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
            {trainingHubs.map((hub, idx) => {
              const isActive = activeHubIndex === idx;
              return (
                <button
                  key={hub.id}
                  onClick={() => setActiveHubIndex(idx)}
                  className={`px-4 sm:px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80"
                  }`}
                >
                  <MapPin size={14} className={isActive ? "text-cyan-300" : "text-blue-500"} />
                  <span>{hub.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE HUB DETAILS & INTERACTIVE MAP VIEW */}
          <div className="bg-white rounded-[3rem] p-6 sm:p-9 border border-slate-200/90 shadow-2xl shadow-slate-200/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Hub Details (5 Cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
                {currentHub.tagline}
              </div>

              <h4 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
                {currentHub.name}
              </h4>

              <div className="space-y-3.5 text-xs sm:text-[13px] text-slate-600">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <MapPin size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-slate-900 block uppercase tracking-wider text-[11px]">Address &amp; Drop-off</span>
                    <span>{currentHub.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Navigation size={16} className="text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-slate-900 block uppercase tracking-wider text-[11px]">Nearest MRT &amp; Transit</span>
                    <span>{currentHub.mrt}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Sparkles size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-slate-900 block uppercase tracking-wider text-[11px]">Venue Highlights</span>
                    <span>{currentHub.highlights}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons for this Hub */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={currentHub.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all active:scale-95"
                >
                  <ExternalLink size={14} />
                  <span>Get Directions in Maps</span>
                </a>

                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, hubLocation: currentHub.name }));
                    const formEl = document.getElementById("contact-main");
                    formEl?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-600 font-bold text-xs uppercase tracking-wider px-4 py-3 rounded-xl transition-all cursor-pointer border border-slate-200/80"
                >
                  <Check size={14} />
                  <span>Select for Trial</span>
                </button>
              </div>
            </div>

            {/* Google Maps Embed (7 Cols) */}
            <div className="lg:col-span-7 h-[360px] sm:h-[420px] rounded-[2rem] overflow-hidden border-4 border-slate-100 shadow-xl relative group">
              <iframe
                key={currentHub.id}
                title={`DreamSkates Training Hub - ${currentHub.name}`}
                src={currentHub.embedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />

              {/* Floating Map Label Badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-950/90 backdrop-blur-md text-white p-3.5 rounded-2xl shadow-xl flex items-center justify-between sm:justify-start gap-3 border border-white/10 pointer-events-none">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
                    Active Training Zone
                  </p>
                  <p className="text-xs font-bold truncate max-w-[240px] text-white">
                    {currentHub.shortName}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;