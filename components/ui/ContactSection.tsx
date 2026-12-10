"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  MapPin,
  ExternalLink,
  ArrowRight,
  Phone,
  Check,
  Sparkles,
  Clock
} from "lucide-react";

// Custom SVG Icons for Brands
function InstagramIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export default function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("+65 8854 9745");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  return (
    <section className="py-20 sm:py-24 bg-slate-50 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span>Connect &amp; Follow Our Community</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase italic">
            Direct <span className="text-blue-600">Channels</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium">
            Reach our coaching team directly on WhatsApp or stay updated via our social media pages.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          
          {/* Card 1: WhatsApp */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all shadow-xs">
                  <MessageCircle size={28} />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Fastest
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                WhatsApp Hotline
              </p>
              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">
                +65 8854 9745
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Direct hotline for session bookings, slot queries, and immediate customer assistance.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2">
              <a
                href="https://wa.me/6588549745"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-2xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
              >
                <span>Chat Now</span>
                <ArrowRight size={13} />
              </a>
              <button
                onClick={handleCopy}
                aria-label="Copy phone number"
                className="p-3 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer"
                title="Copy Number"
              >
                {copiedPhone ? (
                  <Check size={16} className="text-emerald-600" />
                ) : (
                  <Phone size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Card 2: Instagram */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#f09433]/15 via-[#dc2743]/15 to-[#bc1888]/15 text-[#dc2743] flex items-center justify-center group-hover:from-[#f09433] group-hover:via-[#dc2743] group-hover:to-[#bc1888] group-hover:text-white transition-all shadow-xs">
                  <InstagramIcon className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
                  Instagram
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Official Account
              </p>
              <h3 className="text-lg font-black text-slate-900 mb-2 tracking-tight">
                @dreamskatesacademy
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Watch student reels, coaching tips, lesson highlights, and behind-the-scenes skating clips.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <a
                href="https://www.instagram.com/dreamskatesacademy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-3 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 text-white rounded-2xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-pink-500/20 active:scale-95 transition-all"
              >
                <span>Visit Instagram</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Card 3: Facebook */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white transition-all shadow-xs">
                  <FacebookIcon className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Facebook
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Official Page
              </p>
              <h3 className="text-lg font-black text-slate-900 mb-2 tracking-tight">
                DreamSkates Academy
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Follow our official page for event announcements, photo albums, and academy updates.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <a
                href="https://www.facebook.com/dreamskatesacademy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-3 bg-[#1877F2] hover:bg-[#166fe5] text-white rounded-2xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all"
              >
                <span>Visit Facebook</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Card 4: Location */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-xs">
                  <MapPin size={28} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Flagship
                </span>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Training Grounds
              </p>
              <h3 className="text-lg font-black text-slate-900 mb-2 tracking-tight">
                Jurong Lake Gardens
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                104 Yuan Ching Road, Singapore 618665. 5-minute sheltered walk from Lakeside MRT (EWL).
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <a
                href="https://maps.google.com/?q=Jurong+Lake+Gardens+Singapore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all shadow-sm"
              >
                <span>Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

        </div>

        {/* Operating Schedule Strip */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="text-base font-black uppercase italic tracking-tight text-slate-900">
                Opening Hours:
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                <strong>Tue – Fri:</strong> 10:00 AM – 8:00 PM &nbsp;|&nbsp; <strong>Sat – Sun:</strong> 9:00 AM – 7:00 PM &nbsp;|&nbsp; <strong>Mon:</strong> Closed
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6588549745"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all shrink-0"
          >
            <MessageCircle size={15} />
            <span>Message Coach on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
