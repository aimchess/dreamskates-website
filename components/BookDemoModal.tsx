"use client";
import React, { useState, useEffect } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  ArrowRight,
  MessageCircle,
  Sparkles,
  CreditCard,
  CheckCircle2,
  PackageCheck
} from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

// Fallback LMS slots if fetch is pending
const DEFAULT_LMS_SLOTS = [
  { id: "sat-10", day: "Sat", dayFull: "Saturday", time: "10:00", label: "Saturday • 10:00 AM", remaining: 8 },
  { id: "sat-11", day: "Sat", dayFull: "Saturday", time: "11:00", label: "Saturday • 11:00 AM", remaining: 9 },
  { id: "sat-13", day: "Sat", dayFull: "Saturday", time: "13:00", label: "Saturday • 1:00 PM", remaining: 8 },
  { id: "sat-14", day: "Sat", dayFull: "Saturday", time: "14:00", label: "Saturday • 2:00 PM", remaining: 7 },
  { id: "sat-15", day: "Sat", dayFull: "Saturday", time: "15:00", label: "Saturday • 3:00 PM", remaining: 6 },
  { id: "sat-16", day: "Sat", dayFull: "Saturday", time: "16:00", label: "Saturday • 4:00 PM", remaining: 7 },
  { id: "sun-10", day: "Sun", dayFull: "Sunday", time: "10:00", label: "Sunday • 10:00 AM", remaining: 8 },
  { id: "sun-11", day: "Sun", dayFull: "Sunday", time: "11:00", label: "Sunday • 11:00 AM", remaining: 7 },
  { id: "sun-13", day: "Sun", dayFull: "Sunday", time: "13:00", label: "Sunday • 1:00 PM", remaining: 9 },
  { id: "sun-14", day: "Sun", dayFull: "Sunday", time: "14:00", label: "Sunday • 2:00 PM", remaining: 6 },
  { id: "sun-15", day: "Sun", dayFull: "Sunday", time: "15:00", label: "Sunday • 3:00 PM", remaining: 10 },
  { id: "mon-17", day: "Mon", dayFull: "Monday", time: "17:00", label: "Monday • 5:00 PM", remaining: 8 },
  { id: "tue-16", day: "Tue", dayFull: "Tuesday", time: "16:00", label: "Tuesday • 4:00 PM", remaining: 8 },
  { id: "tue-17", day: "Tue", dayFull: "Tuesday", time: "17:00", label: "Tuesday • 5:00 PM", remaining: 6 },
];

function getNextSaturdayString() {
  const d = new Date();
  const day = d.getDay();
  const diff = (6 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}

function getDayDetails(dateStr: string) {
  if (!dateStr) return { dayFull: "Saturday", dayShort: "Sat", formattedLabel: "" };
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3) return { dayFull: "Saturday", dayShort: "Sat", formattedLabel: "" };
  const [year, month, day] = parts;
  const d = new Date(year, month - 1, day);
  const dayIndex = d.getDay();
  const dayFullNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayShortNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  const dayFull = dayFullNames[dayIndex];
  const dayShort = dayShortNames[dayIndex];
  const formattedLabel = `${dayFull}, ${day} ${monthNames[month - 1]} ${year}`;
  
  return { dayFull, dayShort, formattedLabel };
}

function formatTimeTo12Hour(timeStr: string) {
  if (!timeStr) return "";
  const [hStr, mStr] = timeStr.split(":");
  const h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  const dh = h % 12 || 12;
  return `${dh}:${mStr || "00"} ${ampm}`;
}

function getAvailableTimesForDate(dateStr: string, allSlots: any[]) {
  const { dayShort } = getDayDetails(dateStr);
  const matched = (allSlots || []).filter(
    (s) => s.day?.toLowerCase() === dayShort.toLowerCase() ||
           s.dayFull?.toLowerCase().startsWith(dayShort.toLowerCase())
  );

  if (matched.length > 0) {
    const seen = new Set<string>();
    const times: { time: string; label: string }[] = [];
    matched.forEach((s) => {
      if (!seen.has(s.time)) {
        seen.add(s.time);
        times.push({
          time: s.time,
          label: formatTimeTo12Hour(s.time),
        });
      }
    });
    times.sort((a, b) => a.time.localeCompare(b.time));
    return times;
  }

  // Weekday fallback slots when no regular group slot is scheduled
  const defaultTimes = ["15:00", "16:00", "17:00", "18:00"];
  return defaultTimes.map((t) => ({
    time: t,
    label: formatTimeTo12Hour(t),
  }));
}

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();

  const [availableSlots, setAvailableSlots] = useState<any[]>(DEFAULT_LMS_SLOTS);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  const initialDate = getNextSaturdayString();
  const initialDayDetails = getDayDetails(initialDate);
  const initialTimes = getAvailableTimesForDate(initialDate, DEFAULT_LMS_SLOTS);
  const initialTime = initialTimes[0]?.time || "10:00";

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    age: "",
    experience: "Beginner",
    centreName: "Jurong Lake Gardens",
    slotKey: `${initialDayDetails.dayShort.toLowerCase()}-${initialTime.replace(":", "")}`,
    day: initialDayDetails.dayFull,
    time: initialTime,
    classDate: initialDate,
    equipment: "Free rental skates and gear",
    shoeSize: "",
  });

  const [paymentMode, setPaymentMode] = useState<"stripe" | "paynow">("stripe");
  const [copiedUen, setCopiedUen] = useState(false);

  const handleCopyUen = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("53497280B");
      setCopiedUen(true);
      setTimeout(() => setCopiedUen(false), 2000);
    }
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingConfirmation, setBookingConfirmation] = useState<any>(null);
  const [whatsappRedirectUrl, setWhatsappRedirectUrl] = useState<string>("");

  // Fetch live schedule slots from LMS when modal opens
  useEffect(() => {
    if (isOpen) {
      setSubmitStatus("idle");
      setErrorMessage("");
      setBookingConfirmation(null);

      setIsLoadingSlots(true);
      fetch("/api/trial-slots")
        .then((res) => res.json())
        .then((data) => {
          if (data?.slots && Array.isArray(data.slots) && data.slots.length > 0) {
            setAvailableSlots(data.slots);
            setFormData((prev) => {
              const { dayFull, dayShort } = getDayDetails(prev.classDate);
              const times = getAvailableTimesForDate(prev.classDate, data.slots);
              const isCurrentTimeValid = times.some((t) => t.time === prev.time);
              const selectedTime = isCurrentTimeValid ? prev.time : (times[0]?.time || "10:00");
              return {
                ...prev,
                day: dayFull,
                time: selectedTime,
                slotKey: `${dayShort.toLowerCase()}-${selectedTime.replace(":", "")}`,
              };
            });
          }
        })
        .catch((err) => {
          console.warn("LMS slots fetch error, using cached slots:", err);
        })
        .finally(() => {
          setIsLoadingSlots(false);
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDateChange = (newDate: string) => {
    const { dayFull, dayShort } = getDayDetails(newDate);
    const times = getAvailableTimesForDate(newDate, availableSlots);
    const isCurrentTimeValid = times.some((t) => t.time === formData.time);
    const nextTime = isCurrentTimeValid ? formData.time : (times[0]?.time || "10:00");

    setFormData((prev) => ({
      ...prev,
      classDate: newDate,
      day: dayFull,
      time: nextTime,
      slotKey: `${dayShort.toLowerCase()}-${nextTime.replace(":", "")}`,
    }));
  };

  const handleTimeSelect = (timeStr: string) => {
    const { dayShort } = getDayDetails(formData.classDate);
    setFormData((prev) => ({
      ...prev,
      time: timeStr,
      slotKey: `${dayShort.toLowerCase()}-${timeStr.replace(":", "")}`,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const payload = {
        studentName: formData.studentName,
        parentName: formData.parentName,
        parentPhone: formData.phone,
        parentEmail: formData.email,
        age: formData.age,
        experience: formData.experience,
        centreName: "Jurong Lake Gardens",
        day: formData.day,
        time: formData.time,
        classDate: formData.classDate,
        notes: `Equipment: ${formData.equipment}. Shoe Size: ${formData.shoeSize || "Not specified"}. Trial: S$40 for 1 hour.`,
      };

      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to save trial booking. Please try again.");
      }

      setBookingConfirmation(data.booking || formData);
      setWhatsappRedirectUrl(data.whatsappUrl || "");

      // If user chose Stripe checkout, initiate secure Stripe session for S$ 40 (1 Hour)
      if (paymentMode === "stripe") {
        try {
          const checkoutRes = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              items: [
                {
                  id: "trial-1hr",
                  productId: "trial-1hr",
                  name: `1-Hour Trial Lesson - Jurong Lake Gardens (${formData.day} ${formData.time})`,
                  price: 40,
                  image: "/1.webp",
                  quantity: 1,
                  category: "Inline Skates",
                },
              ],
              customer: {
                name: formData.studentName || formData.parentName || "Student",
                email: formData.email || "student@example.com",
                phone: formData.phone,
                address: `Jurong Lake Gardens Hub`,
                postalCode: "Singapore",
                deliveryNotes: `1-Hour Trial Session: ${formData.classDate} at ${formData.time} at Jurong Lake Gardens. Skates & Gear: Free rental skates and gear.`,
              },
              subtotal: 40,
              shipping: 0,
              total: 40,
            }),
          });

          const checkoutData = await checkoutRes.json();
          if (checkoutData.url) {
            window.location.href = checkoutData.url;
            return;
          } else if (checkoutData.orderId) {
            window.location.href = `/shop/success?order_id=${checkoutData.orderId}&simulated=true&type=trial`;
            return;
          }
        } catch (checkoutErr) {
          console.error("Stripe Checkout init error:", checkoutErr);
        }
      }

      setSubmitStatus("success");
    } catch (err: any) {
      console.error("Booking failed:", err);
      setErrorMessage(err.message || "Failed to book trial. You can also message our WhatsApp hotline directly (+65 8854 9745).");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsApp = () => {
    if (whatsappRedirectUrl) {
      window.open(whatsappRedirectUrl, "_blank");
    } else {
      const msg = `Hi DreamSkates Academy! I'm booking a 1-Hour Trial Class ($40) for ${formData.studentName} at Jurong Lake Gardens on ${formData.classDate} at ${formData.time}. Equipment: Free rental skates and gear.`;
      window.open(`https://wa.me/6588549745?text=${encodeURIComponent(msg)}`, "_blank");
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
        <div className="p-4 sm:p-7 pb-3 sm:pb-4 flex items-start justify-between shrink-0 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 to-white">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 mb-2">
              <Sparkles size={13} className="text-blue-600 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-700">
                Live LMS Timeslot Availability • Jurong Lake Gardens
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight leading-none">
              Book Trial Class <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                S$ 40 for 1 Hour
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1.5">
              <MapPin size={13} className="text-blue-600 shrink-0" />
              <span>Location: <b>Jurong Lake Gardens</b></span>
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
        <div className="p-4 sm:p-7 pt-3 sm:pt-4 overflow-y-auto">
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
                  Student profile created and confirmed in the LMS for <b>Jurong Lake Gardens</b>.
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
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Training Location</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      Jurong Lake Gardens
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">Coaching Team</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <User className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      NROC Certified Coaches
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
                    <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] block">LMS Timeslot</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      {formData.time} (1 Hour)
                    </span>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-900 font-bold mt-2">
                  <div className="flex items-center gap-2">
                    <CreditCard size={15} className="text-emerald-600" />
                    <span>Trial Class Fee (1 Hour):</span>
                  </div>
                  <span className="text-sm font-black text-emerald-700">S$ 40 SGD</span>
                </div>

                <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3 flex items-center justify-between text-[11px] text-blue-800 font-bold mt-2">
                  <div className="flex items-center gap-1.5">
                    <PackageCheck size={14} className="text-blue-600" />
                    <span>Equipment:</span>
                  </div>
                  <span className="font-bold text-blue-900">Free rental skates and gear included</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                {paymentMode === "paynow" ? (
                  <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-purple-800 uppercase tracking-wider text-[11px]">PayNow / PayLah Details</span>
                      <button
                        type="button"
                        onClick={handleCopyUen}
                        className="px-2.5 py-1 rounded-md bg-purple-200 hover:bg-purple-300 text-purple-900 text-[10px] font-bold transition-all cursor-pointer"
                      >
                        {copiedUen ? "Copied!" : "Copy UEN 53497280B"}
                      </button>
                    </div>
                    <p className="text-slate-600">
                      Please transfer <b>S$ 40.00</b> to UEN <b>53497280B (DREAMSKATES)</b> with reference <b>{bookingConfirmation?.studentName || formData.studentName}</b>.
                    </p>
                  </div>
                ) : (
                  <a
                    href="/quick-pay?item=trial-1hr"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                  >
                    <CreditCard size={15} />
                    <span>Pay S$40 Trial Fee with Stripe Online</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black py-3.5 rounded-2xl transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2.5 text-xs uppercase tracking-wider cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>
                    {paymentMode === "paynow"
                      ? "Send PayNow Screenshot on WhatsApp"
                      : "Open WhatsApp Confirmation (+65 8854 9745)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={closeDemoModal}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-2xl transition-all text-xs uppercase tracking-wider cursor-pointer"
                >
                  Done &amp; Close
                </button>
              </div>
            </div>
          ) : (
            /* =============================================================
               BOOKING FORM
               ============================================================= */
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              
              {/* Row 1: Student Profile */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-blue-600" />
                    1. Student Details
                  </p>
                  <span className="text-[10px] text-slate-400 font-semibold">* Required fields</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Student Full Name *
                    </label>
                    <input 
                      placeholder="e.g. Lucas Tan" 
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Parent Phone / WhatsApp *
                    </label>
                    <input 
                      type="tel"
                      placeholder="+65 8854 9745" 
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

                <div className="grid grid-cols-2 gap-3">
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

              {/* Row 2: Date & LMS Timeslot Selection */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    2. Choose Session Date &amp; Time
                  </p>
                  <span className="text-[10px] font-bold text-blue-600 flex items-center gap-1">
                    <MapPin size={11} /> Jurong Lake Gardens Hub
                  </span>
                </div>

                {/* Date Picker */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                      Trial Date *
                    </label>
                    <span className="text-[11px] font-black text-blue-700">
                      {getDayDetails(formData.classDate).formattedLabel}
                    </span>
                  </div>
                  <input 
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className="modal-input text-xs font-semibold cursor-pointer"
                    value={formData.classDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                  />
                </div>

                {/* LMS Timeslot Buttons */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                      Select Available Time Slot for {getDayDetails(formData.classDate).dayFull}:
                    </label>
                    {isLoadingSlots && (
                      <span className="text-[10px] text-blue-600 font-semibold flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin" /> Syncing LMS...
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {getAvailableTimesForDate(formData.classDate, availableSlots).map((slot) => {
                      const isSelected = formData.time === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => handleTimeSelect(slot.time)}
                          className={`py-2.5 px-3 rounded-xl text-center transition-all border cursor-pointer ${
                            isSelected
                              ? "bg-blue-600 text-white border-blue-600 shadow-md font-black ring-2 ring-blue-500/30 scale-[1.02]"
                              : "bg-white hover:bg-blue-50/70 text-slate-800 border-slate-200 font-bold hover:border-blue-300"
                          }`}
                        >
                          <span className="text-xs sm:text-sm font-extrabold block">
                            {slot.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5">
                    * Certified NROC coaches are allocated automatically by the LMS for your session.
                  </p>
                </div>

                {/* Row 3: Equipment Field */}
                <div className="p-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border border-blue-200/90 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <PackageCheck size={14} className="text-blue-600" />
                      <span>Equipment:</span>
                    </label>
                    <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Included
                    </span>
                  </div>

                  <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-blue-200">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span className="text-xs font-black text-slate-900">
                      Free rental skates and gear
                    </span>
                  </div>

                  <div className="pt-1">
                    <input
                      type="text"
                      placeholder="Optional: Child shoe size (EU / US) or height"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-600"
                      value={formData.shoeSize}
                      onChange={(e) => setFormData({...formData, shoeSize: e.target.value})}
                    />
                  </div>
                </div>

              </div>

              {/* Error Alert */}
              {submitStatus === "error" && (
                <div className="p-3 bg-red-50 text-red-700 rounded-2xl flex flex-col gap-2 border border-red-200 text-xs font-semibold animate-in slide-in-from-top-1">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenWhatsApp}
                    className="self-start text-[11px] text-blue-700 font-bold underline hover:text-blue-900 cursor-pointer"
                  >
                    Click here to message our WhatsApp hotline (+65 8854 9745)
                  </button>
                </div>
              )}

              {/* Payment Mode Selection (100% Cashless) */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <CreditCard size={14} className="text-blue-600" />
                    Trial Session: <span className="text-blue-700">S$ 40 for 1 Hour</span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                    100% Cashless
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    onClick={() => setPaymentMode("stripe")}
                    className={`p-2.5 rounded-xl border-2 text-left cursor-pointer transition-all ${
                      paymentMode === "stripe"
                        ? "border-blue-600 bg-white shadow-xs"
                        : "border-slate-200 bg-white/60 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Pay S$40 via Stripe</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${paymentMode === "stripe" ? "bg-blue-600 ring-2 ring-blue-100" : "bg-slate-300"}`} />
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      Credit Card, Apple Pay, Google Pay
                    </span>
                  </div>

                  <div
                    onClick={() => setPaymentMode("paynow")}
                    className={`p-2.5 rounded-xl border-2 text-left cursor-pointer transition-all ${
                      paymentMode === "paynow"
                        ? "border-purple-600 bg-white shadow-xs"
                        : "border-slate-200 bg-white/60 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">PayNow or PayLah</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${paymentMode === "paynow" ? "bg-purple-600 ring-2 ring-purple-100" : "bg-slate-300"}`} />
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      Instant UEN 53497280B (SGQR)
                    </span>
                  </div>
                </div>

                {/* PayNow QR & Details Expansion */}
                {paymentMode === "paynow" && (
                  <div className="mt-2.5 p-3 rounded-xl bg-white border border-purple-200 shadow-xs space-y-2.5 text-xs animate-in fade-in duration-200">
                    <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-purple-700 uppercase tracking-wider text-[11px]">PayNow / PayLah SGQR</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500">Scan & Pay S$40</span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      {/* SGQR PayNow QR Code Box */}
                      <div className="w-28 h-28 bg-white border-2 border-purple-600/30 rounded-xl p-1.5 flex flex-col items-center justify-center shrink-0 shadow-xs">
                        <div className="w-full bg-[#7a1873] text-white text-[8px] font-black uppercase text-center rounded-xs py-0.5 mb-1 tracking-wider">
                          PAYNOW
                        </div>
                        <svg className="w-20 h-20" viewBox="0 0 100 100" fill="currentColor">
                          <rect x="5" y="5" width="28" height="28" fill="#1e1b4b" />
                          <rect x="9" y="9" width="20" height="20" fill="white" />
                          <rect x="13" y="13" width="12" height="12" fill="#7a1873" />

                          <rect x="67" y="5" width="28" height="28" fill="#1e1b4b" />
                          <rect x="71" y="9" width="20" height="20" fill="white" />
                          <rect x="75" y="13" width="12" height="12" fill="#7a1873" />

                          <rect x="5" y="67" width="28" height="28" fill="#1e1b4b" />
                          <rect x="9" y="71" width="20" height="20" fill="white" />
                          <rect x="13" y="75" width="12" height="12" fill="#7a1873" />

                          <rect x="38" y="10" width="8" height="8" fill="#1e1b4b" />
                          <rect x="50" y="10" width="8" height="8" fill="#7a1873" />
                          <rect x="42" y="22" width="6" height="6" fill="#1e1b4b" />
                          <rect x="54" y="24" width="6" height="6" fill="#1e1b4b" />

                          <rect x="10" y="38" width="6" height="6" fill="#1e1b4b" />
                          <rect x="22" y="42" width="6" height="6" fill="#7a1873" />
                          <rect x="38" y="38" width="10" height="10" fill="#7a1873" />
                          <rect x="54" y="38" width="8" height="8" fill="#1e1b4b" />
                          <rect x="68" y="42" width="8" height="8" fill="#1e1b4b" />
                          <rect x="82" y="38" width="8" height="8" fill="#7a1873" />

                          <rect x="12" y="52" width="8" height="8" fill="#7a1873" />
                          <rect x="26" y="54" width="8" height="8" fill="#1e1b4b" />
                          <rect x="40" y="52" width="6" height="6" fill="#1e1b4b" />
                          <rect x="52" y="52" width="8" height="8" fill="#7a1873" />
                          <rect x="66" y="54" width="8" height="8" fill="#1e1b4b" />
                          <rect x="80" y="52" width="6" height="6" fill="#1e1b4b" />

                          <rect x="38" y="68" width="8" height="8" fill="#1e1b4b" />
                          <rect x="52" y="68" width="6" height="6" fill="#7a1873" />
                          <rect x="40" y="80" width="6" height="6" fill="#7a1873" />
                          <rect x="52" y="82" width="8" height="8" fill="#1e1b4b" />
                          <rect x="68" y="70" width="8" height="8" fill="#1e1b4b" />
                          <rect x="80" y="74" width="8" height="8" fill="#7a1873" />
                          <rect x="72" y="84" width="6" height="6" fill="#1e1b4b" />
                          <rect x="84" y="84" width="6" height="6" fill="#1e1b4b" />
                        </svg>
                      </div>

                      {/* PayNow Transfer Info */}
                      <div className="space-y-1.5 flex-1 w-full">
                        <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-200">
                          <div>
                            <span className="text-[10px] text-slate-500 font-bold uppercase block">UEN Number</span>
                            <span className="font-mono font-black text-sm text-purple-700">53497280B</span>
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyUen}
                            className="px-2.5 py-1 rounded-md bg-purple-100 hover:bg-purple-200 text-purple-800 text-[10px] font-bold transition-all cursor-pointer"
                          >
                            {copiedUen ? "Copied!" : "Copy UEN"}
                          </button>
                        </div>

                        <div className="text-[11px] text-slate-600 space-y-0.5">
                          <p><b>Recipient:</b> DREAMSKATES (Singapore UEN)</p>
                          <p><b>Amount:</b> S$ 40.00 SGD</p>
                          <p><b>Reference:</b> {formData.studentName || "Student Name"} (Trial)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-black py-3.5 sm:py-4 rounded-2xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2.5 uppercase italic tracking-wider shadow-xl shadow-blue-500/25 active:scale-[0.99] cursor-pointer text-xs sm:text-sm group"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{paymentMode === "stripe" ? "Connecting to Stripe Checkout..." : "Registering Trial with LMS..."}</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {paymentMode === "stripe"
                          ? "Proceed to Stripe Checkout (S$ 40 for 1 Hour)"
                          : "Confirm Booking (Pay S$40 via PayNow / PayLah)"}
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>

              {/* Trust Footer */}
              <div className="flex items-center justify-center gap-2 text-slate-400 pt-0.5">
                <ShieldCheck size={14} className="text-emerald-500" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-center text-slate-500">
                  NROC-Certified Coaches · Free Rental Skates and Gear · Jurong Lake Gardens
                </p>
              </div>

            </form>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .modal-input {
          width: 100%;
          padding: 0.6rem 0.9rem;
          background-color: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 0.85rem;
          font-weight: 600;
          font-size: 15px;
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
          font-size: 0.825rem;
        }
      `}} />
    </div>
  );
}