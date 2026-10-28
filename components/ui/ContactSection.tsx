"use client";
import React, { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Check,
  ShieldCheck,
  Baby,
  Navigation,
  Award,
  Sparkles,
  ExternalLink,
  Calendar,
  Compass,
  CheckCircle2,
  CheckCircle,
  ArrowRight,
  Zap,
  PackageCheck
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
    id: "jurong",
    name: "Jurong Lake Gardens (Flagship)",
    shortName: "Jurong Lake Gardens",
    tagline: "Lakeside Waterfront • Modern Flat Boardwalks & Dedicated Skate Areas",
    address: "Lakeside Field Promenade, 104 Yuan Ching Road, Singapore 618665",
    mrt: "Lakeside MRT (EWL, 5-minute walk)",
    parking: "North & South Carpark along Yuan Ching Road",
    highlights: "Picturesque waterfront promenade, extra-wide smooth pedestrian surfaces, sheltered pavilions, and modern washrooms.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.751682502931!2d103.72712447472488!3d1.340058461652157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da0ff541c9b685%3A0x2a59a7f34027419f!2sJurong%20Lake%20Gardens!5e0!3m2!1sen!2ssg!4v1710000000003!5m2!1sen!2ssg",
    directionsUrl: "https://maps.google.com/?q=Jurong+Lake+Gardens+Singapore",
    badgeColor: "bg-blue-600 text-white"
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
    hubLocation: "Jurong Lake Gardens",
    skatingLevel: "Beginner (Never skated before)",
    needsGear: "Free rental skates and gear",
    preferredTime: "Weekend Morning (10:00 AM - 11:00 AM)",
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
    const typeLabel = inquiryType === "trial" ? "TRIAL CLASS ($40 / 1 HR)" : "GENERAL INQUIRY";
    const textLines = [
      `*DreamSkates Academy Singapore - ${typeLabel}*`,
      `━━━━━━━━━━━━━━━━━━`,
      `👤 *Parent/Contact:* ${formData.parentName || "Not provided"}`,
      `📞 *Phone:* ${formData.phone || "Not provided"}`,
      formData.email ? `✉️ *Email:* ${formData.email}` : "",
      inquiryType === "trial" ? `🧒 *Skater Name:* ${formData.kidName || "Same as parent"}` : "",
      inquiryType === "trial" ? `🎂 *Age Group:* ${formData.kidAge}` : "",
      `📍 *Location:* Jurong Lake Gardens`,
      `⛸️ *Experience Level:* ${formData.skatingLevel}`,
      inquiryType === "trial" ? `🛡️ *Equipment:* ${formData.needsGear}` : "",
      `⏰ *Preferred Timing:* ${formData.preferredTime}`,
      formData.comment ? `📝 *Notes/Questions:* ${formData.comment}` : "",
      `━━━━━━━━━━━━━━━━━━`,
      `Sent via dreamskatesacademy.com`
    ].filter(Boolean).join("%0A");

    window.open(`https://wa.me/6588549745?text=${textLines}`, "_blank");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const currentHub = trainingHubs[activeHubIndex] || trainingHubs[0];

  return (
    <section id="contact-main" className="py-16 sm:py-20 bg-slate-50 font-sans selection:bg-blue-600 selection:text-white relative">
      
      {/* Background Accent */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-100/40 via-indigo-50/20 to-transparent pointer-events-none rounded-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white mb-4 shadow-lg shadow-blue-500/25">
            <Zap size={14} className="fill-current text-cyan-300 animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">
              Jurong Lake Gardens • Singapore
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-tight mb-4">
            Connect With Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Coaching Team</span>
          </h2>

          <p className="text-slate-600 font-medium text-sm sm:text-base max-w-xl leading-relaxed">
            Have questions about trial lessons or schedules? Message our WhatsApp hotline or submit an inquiry below.
          </p>
        </div>

        {/* 4 Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          
          {/* Card 1: WhatsApp */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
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
                +65 8854 9745
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Fastest channel for session bookings &amp; schedule updates.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
              >
                <span>Chat Now</span>
                <ArrowRight size={13} />
              </a>
              <button
                onClick={() => handleCopy("+65 8854 9745", "phone")}
                aria-label="Copy phone number"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer relative"
                title="Copy Number"
              >
                {copiedField === "phone" ? (
                  <Check size={16} className="text-emerald-600" />
                ) : (
                  <Phone size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Card 2: Training Location */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <MapPin size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                  Only Location
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Training Grounds
              </p>
              <h4 className="text-lg font-black text-slate-900 mb-1 tracking-tight">
                Jurong Lake Gardens
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                104 Yuan Ching Road. 5-min walk from Lakeside MRT (EWL).
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100">
              <a
                href="https://maps.google.com/?q=Jurong+Lake+Gardens+Singapore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Card 3: Trial Rate */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all shadow-sm">
                  <Clock size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                  1 Hour
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Trial Session
              </p>
              <h4 className="text-xl font-black text-slate-900 mb-1 tracking-tight">
                S$ 40 for 1 Hour
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Complete assessment with NROC certified coaches. Skates and gear included.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-slate-100">
              <button
                onClick={openDemoModal}
                className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Book Trial ($40)</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Card 4: Equipment */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 text-cyan-400 flex items-center justify-center shadow-sm">
                  <PackageCheck size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30">
                  Provided Free
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Equipment
              </p>
              <h4 className="text-lg font-black text-white mb-2 tracking-tight">
                Free rental skates and gear
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Full set of sanitized inline skates, safety helmet, knee pads, elbow pads, and wrist guards.
              </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                <span>Sizes EU 26 to EU 45 provided</span>
              </div>
            </div>
          </div>

        </div>

        {/* Form and Coach Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 sm:p-9 border border-slate-200/90 shadow-xl shadow-slate-200/50">
            
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-5 border-b border-slate-100">
              <div>
                <span className="text-blue-600 font-black text-[11px] uppercase tracking-widest block mb-1">
                  Admissions Desk
                </span>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight">
                  Send an Inquiry
                </h3>
              </div>

              {/* Mode Toggle */}
              <div className="flex p-1 bg-slate-100 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setInquiryType("trial")}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    inquiryType === "trial"
                      ? "bg-white text-blue-600 shadow-sm font-black"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Trial Class ($40)
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType("general")}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    inquiryType === "general"
                      ? "bg-white text-blue-600 shadow-sm font-black"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  General
                </button>
              </div>
            </div>

            {isSubmitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center">
                  <CheckCircle size={36} />
                </div>
                <h4 className="text-xl font-black text-slate-900">Message Received!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you <b>{formData.parentName || "Parent"}</b>! Our coaching team for Jurong Lake Gardens will contact you via WhatsApp (+65 8854 9745) shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      Parent / Contact Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="e.g. Rachel Tan"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-xs focus:bg-white focus:border-blue-600 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="8854 9745"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-xs focus:bg-white focus:border-blue-600 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rachel.tan@example.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-xs focus:bg-white focus:border-blue-600 outline-none"
                    />
                  </div>

                  {inquiryType === "trial" && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                        Skater Name *
                      </label>
                      <input
                        type="text"
                        name="kidName"
                        required
                        value={formData.kidName}
                        onChange={handleChange}
                        placeholder="e.g. Lucas Tan"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 text-xs focus:bg-white focus:border-blue-600 outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Training Location - Fixed notice */}
                <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-center justify-between text-xs font-bold text-blue-900">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-blue-600" />
                    Location: <b>Jurong Lake Gardens</b> (Exclusive Singapore Training Hub)
                  </span>
                  <span className="text-[9px] uppercase font-black bg-blue-600 text-white px-2 py-0.5 rounded-full">
                    Fixed
                  </span>
                </div>

                {/* Equipment field */}
                {inquiryType === "trial" && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider block">
                      Equipment
                    </label>
                    <div className="flex items-center gap-2 text-xs font-black text-slate-900">
                      <CheckCircle2 size={15} className="text-emerald-600" />
                      <span>Free rental skates and gear</span>
                    </div>
                  </div>
                )}

                {/* Question / Notes */}
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    Questions or Preferred Day/Time
                  </label>
                  <textarea
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    rows={2}
                    placeholder="e.g. Inquiring for Saturday morning trial at Jurong Lake Gardens. Child shoe size EU 30."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 text-xs focus:bg-white focus:border-blue-600 outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="flex-1 py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>Send via WhatsApp (Fastest)</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Info Box (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 p-0.5 shadow-md shrink-0">
                  <img
                    src="/dreamskate-logo.png"
                    alt="DreamSkates Singapore"
                    className="w-full h-full object-contain rounded-2xl bg-slate-950 p-1"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900 uppercase italic tracking-tight">
                    DreamSkates Academy
                  </h4>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    NROC Certified Coaches
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Our lessons are led by <strong className="text-slate-900 font-bold">NROC certified coaches</strong>. From first-time upright balance to slalom racing, our coaches guide every child with patience, structured milestones, and safety pads.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  <span>100% Free rental skates and gear for trial students</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  <span>Trial class: 1 Hour for S$ 40</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  <span>Small coach-to-student ratio at Jurong Lake Gardens</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="tel:+6588549745"
                  className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all block text-center"
                >
                  <Phone size={14} />
                  <span>Call +65 8854 9745</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Training Venue Map */}
        <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200/60 inline-block">
              Exclusive Training Grounds
            </span>
            <h4 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight">
              Jurong Lake Gardens Hub
            </h4>
            <div className="space-y-3 text-xs text-slate-600">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="text-blue-600 shrink-0 mt-0.5" />
                <span>Lakeside Field Promenade, 104 Yuan Ching Road, Singapore 618665</span>
              </p>
              <p className="flex items-start gap-2">
                <Navigation size={15} className="text-cyan-600 shrink-0 mt-0.5" />
                <span>5-minute walk from Lakeside MRT (EWL). Parking at North/South Carpark.</span>
              </p>
            </div>
            <div className="pt-2">
              <a
                href={currentHub.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all"
              >
                <ExternalLink size={14} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 h-[300px] sm:h-[350px] rounded-2xl overflow-hidden border border-slate-200">
            <iframe
              title="DreamSkates Jurong Lake Gardens"
              src={currentHub.embedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;