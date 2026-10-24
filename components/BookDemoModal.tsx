"use client";
import React, { useState, useEffect } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  Zap, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  ArrowRight,
  MessageCircle,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

const CENTRES = [
  { id: "jurong", name: "Jurong Lake Gardens", label: "Jurong Lake Gardens Hub (Flagship)" },
  { id: "ecp", name: "East Coast Park Hub", label: "East Coast Park (Park Hub)" },
  { id: "bishan", name: "Bishan Park Hub", label: "Bishan - Ang Mo Kio Park" },
  { id: "clementi", name: "Clementi Sports Hall", label: "Clementi Sports Complex" }
];

const COACHES = [
  { id: "leo", name: "Leo", label: "Coach Leo (S$40/hr ICP Certified)", rate: "S$ 40/hr" },
  { id: "viv", name: "Viv", label: "Coach Viv (Founder & ICP Coach)", rate: "S$ 40/hr" },
  { id: "auto", name: "Auto", label: "Best Available Certified Coach", rate: "Standard" }
];

const TIME_SLOTS = [
  "09:00",
  "10:30",
  "16:00",
  "17:30",
  "19:00"
];

const DAYS = [
  "Saturday",
  "Sunday",
  "Wednesday",
  "Friday"
];

// Helper to get next Saturday's date in YYYY-MM-DD
function getNextSaturdayString() {
  const d = new Date();
  const day = d.getDay();
  const diff = (6 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    age: "",
    experience: "Beginner",
    centreName: "Jurong Lake Gardens",
    coachName: "Leo",
    day: "Saturday",
    time: "16:00",
    classDate: getNextSaturdayString(),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingConfirmation, setBookingConfirmation] = useState<any>(null);
  const [whatsappRedirectUrl, setWhatsappRedirectUrl] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      setSubmitStatus("idle");
      setErrorMessage("");
      setBookingConfirmation(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // 1. Post to unified API route which directly persists into DreamSkates OS platform & database
      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to save trial booking. Please try again.");
      }

      setBookingConfirmation(data.booking || formData);
      setWhatsappRedirectUrl(data.whatsappUrl || "");
      setSubmitStatus("success");

    } catch (err: any) {
      console.error("Booking failed:", err);
      setErrorMessage(err.message || "Failed to book trial. You can also book directly via WhatsApp.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsApp = () => {
    if (whatsappRedirectUrl) {
      window.open(whatsappRedirectUrl, "_blank");
    } else {
      const msg = `Hi DreamSkates Academy! I just booked a trial class for ${formData.studentName} on ${formData.classDate} at ${formData.time}.`;
      window.open(`https://wa.me/6584258329?text=${encodeURIComponent(msg)}`, "_blank");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-md flex items-center justify-center z-[1000] p-2.5 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-[2rem] sm:rounded-[2.5rem] w-full max-w-2xl relative animate-in fade-in zoom-in-95 duration-300 shadow-2xl flex flex-col max-h-[92dvh] sm:max-h-[90vh] overflow-hidden border border-slate-100 my-auto">
        
        {/* Top Progress Accent Bar */}
        <div className="h-1.5 w-full bg-slate-100 shrink-0">
          <div className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 w-full animate-pulse" />
        </div>

        {/* Modal Header */}
        <div className="p-4 sm:p-8 pb-3 sm:pb-4 flex items-start justify-between shrink-0 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 to-white">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 mb-2">
              <Sparkles size={13} className="text-blue-600 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-700">
                Direct Platform Booking • DreamSkates OS
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight leading-none">
              Book Trial Class <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                for New Student
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-1.5">
              Instantly creates student profile and posts class directly to coach's weekly schedule.
            </p>
          </div>

          <button 
            type="button"
            onClick={closeDemoModal} 
            className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-2xl text-slate-400 hover:text-slate-800 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-8 pt-3 sm:pt-4 overflow-y-auto">
          {submitStatus === "success" ? (
            /* =============================================================
               SUCCESS CONFIRMATION SCREEN
               ============================================================= */
            <div className="space-y-6 py-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 mx-auto bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-500/15">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 tracking-tight">
                  Trial Class Confirmed!
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Student profile created and successfully scheduled directly into the <b>DreamSkates OS Platform</b>.
                </p>
              </div>

              {/* Booking Summary Card */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Student Name</span>
                  <span className="text-slate-900 font-black text-sm">{bookingConfirmation?.studentName || formData.studentName}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Centre Hub</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      {bookingConfirmation?.centreName || formData.centreName}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Assigned Coach</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <User className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      {bookingConfirmation?.coachName || formData.coachName}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Session Date</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {bookingConfirmation?.trialDate || formData.classDate} ({formData.day})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Session Time</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      {formData.time} (45 mins)
                    </span>
                  </div>
                </div>

                <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3 flex items-center justify-between text-[11px] text-blue-800 font-bold mt-2">
                  <span>Status in DreamSkates OS:</span>
                  <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-black">
                    Active Roster Slot
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2.5 text-xs sm:text-sm uppercase italic tracking-wider cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Open WhatsApp Confirmation</span>
                </button>

                <button
                  type="button"
                  onClick={closeDemoModal}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-2xl transition-all text-xs uppercase tracking-wider cursor-pointer"
                >
                  Done &amp; Close
                </button>
              </div>
            </div>
          ) : (
            /* =============================================================
               BOOKING FORM
               ============================================================= */
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Student Profile */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-blue-600" />
                    1. New Student Profile
                  </p>
                  <span className="text-[10px] text-slate-400 font-semibold">* Required fields</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Student Full Name *
                    </label>
                    <input 
                      placeholder="e.g. Leo Tan" 
                      required 
                      className="modal-input"
                      value={formData.studentName}
                      onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input 
                      placeholder="e.g. Rachel Tan" 
                      required 
                      className="modal-input"
                      value={formData.parentName}
                      onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Parent Phone / WhatsApp *
                    </label>
                    <input 
                      type="tel"
                      placeholder="+65 9123 4567" 
                      required 
                      className="modal-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Parent Email Address
                    </label>
                    <input 
                      type="email"
                      placeholder="rachel.tan@example.com" 
                      className="modal-input"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Student Age *
                    </label>
                    <input 
                      type="number" 
                      placeholder="e.g. 7" 
                      required
                      min="3"
                      max="75"
                      className="modal-input"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Current Skating Level
                    </label>
                    <select 
                      className="modal-input bg-white cursor-pointer"
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    >
                      <option value="Beginner">Stage 01: Beginner (First-timer)</option>
                      <option value="Intermediate">Stage 02: Intermediate (Can glide)</option>
                      <option value="Advanced">Stage 03: Advanced (Turning &amp; Stride)</option>
                      <option value="Competitive">Stage 04: Rollercross / Slalom</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 2: Scheduling & Coach Assignment */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  2. Trial Class Scheduling
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Centre Hub *
                    </label>
                    <select 
                      className="modal-input bg-white cursor-pointer"
                      value={formData.centreName}
                      onChange={(e) => setFormData({...formData, centreName: e.target.value})}
                    >
                      {CENTRES.map((c) => (
                        <option key={c.id} value={c.name}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Assign Coach *
                    </label>
                    <select 
                      className="modal-input bg-white cursor-pointer"
                      value={formData.coachName}
                      onChange={(e) => setFormData({...formData, coachName: e.target.value})}
                    >
                      {COACHES.map((coach) => (
                        <option key={coach.id} value={coach.name}>{coach.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Day of Week *
                    </label>
                    <select 
                      className="modal-input bg-white cursor-pointer text-xs"
                      value={formData.day}
                      onChange={(e) => setFormData({...formData, day: e.target.value})}
                    >
                      {DAYS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Time Slot *
                    </label>
                    <select 
                      className="modal-input bg-white cursor-pointer text-xs"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>{t} SGT</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Trial Date *
                    </label>
                    <input 
                      type="date"
                      required
                      className="modal-input text-xs"
                      value={formData.classDate}
                      onChange={(e) => setFormData({...formData, classDate: e.target.value})}
                    />
                  </div>
                </div>

                {/* Duration & Pay Summary Banner matching platform screenshot */}
                <div className="bg-gradient-to-r from-blue-50/90 to-indigo-50/80 border border-blue-200/90 rounded-2xl p-3.5 text-xs space-y-1">
                  <div className="font-extrabold text-blue-950 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      Class Duration: 45 Minutes (Complimentary Trial)
                    </span>
                    <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full font-black text-[9px] uppercase tracking-wider">
                      Trial Rate
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Automatically creates student profile, assigns coach schedule, and notifies instructor via DreamSkates OS.
                  </div>
                </div>
              </div>

              {/* Error Alert */}
              {submitStatus === "error" && (
                <div className="p-3.5 bg-red-50 text-red-700 rounded-2xl flex flex-col gap-2 border border-red-200 text-xs font-semibold animate-in slide-in-from-top-1">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenWhatsApp}
                    className="self-start text-[11px] text-blue-700 font-bold underline hover:text-blue-900 cursor-pointer"
                  >
                    Click here to book immediately on WhatsApp instead
                  </button>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-black py-4 sm:py-4.5 rounded-2xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2.5 uppercase italic tracking-wider shadow-xl shadow-blue-500/25 active:scale-[0.99] cursor-pointer text-xs sm:text-sm group"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Posting to DreamSkates OS Platform...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        <span className="hidden sm:inline">Book Trial Class &amp; Add to Coach Schedule</span>
                        <span className="sm:hidden">Book Trial Class Now</span>
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>

              {/* Trust Footer */}
              <div className="flex items-center justify-center gap-2 text-slate-400 pt-1">
                <ShieldCheck size={14} className="text-emerald-500" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-center text-slate-500">
                  Zero-Spam Guarantee · ICP-Certified Safety · Immediate Platform Confirmation
                </p>
              </div>

            </form>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .modal-input {
          width: 100%;
          padding: 0.65rem 1rem;
          background-color: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 0.85rem;
          font-weight: 600;
          font-size: 16px;
          color: #0f172a;
          outline: none;
          transition: all 0.2s ease;
        }
        @media (min-width: 640px) {
          .modal-input {
            font-size: 0.825rem;
          }
        }
        .modal-input:focus {
          border-color: #2563eb;
          background-color: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .modal-input::placeholder {
          color: #94a3b8;
          font-weight: 500;
          font-size: 0.85rem;
        }
      `}} />
    </div>
  );
}