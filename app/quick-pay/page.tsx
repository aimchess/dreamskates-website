"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  MessageCircle, 
  ShoppingBag, 
  GraduationCap, 
  ChevronRight,
  MapPin,
  ExternalLink,
  PackageCheck,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface PaymentItem {
  id: string;
  name: string;
  category: "Trial" | "Lessons" | "Merchandise";
  price: number;
  duration?: string;
  description: string;
  badge?: string;
}

const PAYMENT_ITEMS: PaymentItem[] = [
  // 1. TRIALS
  {
    id: "trial-1hr",
    name: "1-Hour Trial Lesson (Assessment & Gear Included)",
    category: "Trial",
    price: 40,
    duration: "60 mins (1 Hour)",
    description: "Full 1-hour trial assessment on safe outdoor park surfaces. Includes certified skates & full 6-piece safety pad rental.",
    badge: "Popular • S$ 40",
  },
  
  // 2. LESSONS & COURSES
  {
    id: "beginner-foundation",
    name: "Beginner Skate Foundation (4 Classes / Month)",
    category: "Lessons",
    price: 180,
    duration: "4 x 60 min sessions",
    description: "Level 1 fundamental curriculum: safe falling, stride glides, heel brakes, and turning confidence.",
    badge: "Level 1",
  },
  {
    id: "intermediate-control",
    name: "Intermediate Maneuver & Slalom (4 Classes / Month)",
    category: "Lessons",
    price: 220,
    duration: "4 x 75 min sessions",
    description: "Level 2 mastery: T-stops, parallel turns, cone agility, backward skating, and park cruising.",
    badge: "Level 2",
  },
  {
    id: "speed-rollercross",
    name: "Speed & Rollercross High-Performance (8 Classes / Month)",
    category: "Lessons",
    price: 320,
    duration: "8 x 90 min sessions",
    description: "Competitive training squad: double-push stride technique, pack draft racing, and race tactics.",
    badge: "Advanced",
  },
  {
    id: "private-1on1",
    name: "Private 1-on-1 Coaching (1 Hour Dedicated)",
    category: "Lessons",
    price: 90,
    duration: "60 mins (1 Hour)",
    description: "Dedicated personal instructor focusing exclusively on your child's pace, technique, or specific goals.",
  },
  {
    id: "holiday-camp",
    name: "3-Day Holiday Intensive Skate Camp",
    category: "Lessons",
    price: 280,
    duration: "3 Half-Day Sessions",
    description: "Action-packed school holiday boot camp combining agility games, skill certificates, and fun challenges.",
    badge: "Holiday Special",
  },

  // 3. MERCHANDISE & GEAR
  {
    id: "gear-pack",
    name: "DreamSkates SafeShield 6-Piece Protective Pad Set",
    category: "Merchandise",
    price: 49,
    description: "High-density knee, elbow, and wrist guards engineered for zero-abrasion impact protection.",
  },
  {
    id: "pro-helmet",
    name: "AeroVent Pro Skate Helmet (CPSC Certified)",
    category: "Merchandise",
    price: 55,
    description: "Dual-certified skate helmet with 12 ventilation channels and micro-dial adjustable headband.",
  },
  {
    id: "junior-skates",
    name: "DreamSkates Pro Junior Adjustable Skates",
    category: "Merchandise",
    price: 149,
    description: "Push-button 4-size adjustable pro skates with aircraft aluminum frames and ABEC-7 chrome bearings.",
    badge: "Best Seller",
  },
  {
    id: "triangle-backpack",
    name: "Heavy-Duty Triangle Inline Skate Backpack",
    category: "Merchandise",
    price: 42,
    description: "Dedicated side carriers for inline skates, helmet pouch, and ventilated moisture mesh.",
  },
];

const TRAINING_HUBS = [
  "Jurong Lake Gardens Hub",
  "Home Delivery (Merchandise Only)",
];

const DEFAULT_LMS_SLOTS = [
  { id: "sat-10", day: "Sat", dayFull: "Saturday", time: "10:00", label: "Saturday • 10:00 AM" },
  { id: "sat-11", day: "Sat", dayFull: "Saturday", time: "11:00", label: "Saturday • 11:00 AM" },
  { id: "sat-13", day: "Sat", dayFull: "Saturday", time: "13:00", label: "Saturday • 1:00 PM" },
  { id: "sat-14", day: "Sat", dayFull: "Saturday", time: "14:00", label: "Saturday • 2:00 PM" },
  { id: "sat-15", day: "Sat", dayFull: "Saturday", time: "15:00", label: "Saturday • 3:00 PM" },
  { id: "sat-16", day: "Sat", dayFull: "Saturday", time: "16:00", label: "Saturday • 4:00 PM" },
  { id: "sun-10", day: "Sun", dayFull: "Sunday", time: "10:00", label: "Sunday • 10:00 AM" },
  { id: "sun-11", day: "Sun", dayFull: "Sunday", time: "11:00", label: "Sunday • 11:00 AM" },
  { id: "sun-13", day: "Sun", dayFull: "Sunday", time: "13:00", label: "Sunday • 1:00 PM" },
  { id: "sun-14", day: "Sun", dayFull: "Sunday", time: "14:00", label: "Sunday • 2:00 PM" },
  { id: "sun-15", day: "Sun", dayFull: "Sunday", time: "15:00", label: "Sunday • 3:00 PM" },
  { id: "mon-17", day: "Mon", dayFull: "Monday", time: "17:00", label: "Monday • 5:00 PM" },
  { id: "tue-16", day: "Tue", dayFull: "Tuesday", time: "16:00", label: "Tuesday • 4:00 PM" },
  { id: "tue-17", day: "Tue", dayFull: "Tuesday", time: "17:00", label: "Tuesday • 5:00 PM" },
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
  const { dayShort, dayFull } = getDayDetails(dateStr);
  const matched = (allSlots || []).filter(
    (s) => s.day?.toLowerCase() === dayShort.toLowerCase() ||
           s.dayFull?.toLowerCase().startsWith(dayShort.toLowerCase())
  );

  if (matched.length > 0) {
    const seen = new Set<string>();
    const times: { time: string; label: string; dayFull: string; day: string }[] = [];
    matched.forEach((s) => {
      if (!seen.has(s.time)) {
        seen.add(s.time);
        times.push({
          time: s.time,
          label: formatTimeTo12Hour(s.time),
          dayFull: s.dayFull || s.day,
          day: s.day,
        });
      }
    });
    times.sort((a, b) => a.time.localeCompare(b.time));
    return times;
  }

  const defaultTimes = ["15:00", "16:00", "17:00", "18:00"];
  return defaultTimes.map((t) => ({
    time: t,
    label: formatTimeTo12Hour(t),
    dayFull,
    day: dayShort,
  }));
}

function QuickPayContent() {
  const searchParams = useSearchParams();
  const preselectedParam = searchParams.get("item") || searchParams.get("course") || searchParams.get("program") || "";

  const [selectedItemId, setSelectedItemId] = useState<string>("trial-1hr");
  const [activeCategory, setActiveCategory] = useState<"All" | "Trial" | "Lessons" | "Merchandise">("All");
  const [selectedMethod, setSelectedMethod] = useState<"card" | "paynow" | "whatsapp">("card");

  const [availableSlots, setAvailableSlots] = useState<any[]>(DEFAULT_LMS_SLOTS);
  const [selectedSlot, setSelectedSlot] = useState<any>(DEFAULT_LMS_SLOTS[0]);
  const [trialDate, setTrialDate] = useState<string>(getNextSaturdayString());

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    venue: TRAINING_HUBS[0],
    preferredDate: "",
    notes: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [paynowSubmitted, setPaynowSubmitted] = useState(false);

  // Fetch live schedule slots from LMS
  useEffect(() => {
    fetch("/api/trial-slots")
      .then((res) => res.json())
      .then((data) => {
        if (data?.slots && Array.isArray(data.slots) && data.slots.length > 0) {
          setAvailableSlots(data.slots);
          setSelectedSlot(data.slots[0]);
        }
      })
      .catch((err) => console.warn("LMS slots fetch error:", err));
  }, []);

  // Preselect from URL parameter
  useEffect(() => {
    if (preselectedParam) {
      const found = PAYMENT_ITEMS.find(
        (i) => i.id.toLowerCase() === preselectedParam.toLowerCase() ||
               i.category.toLowerCase() === preselectedParam.toLowerCase()
      );
      if (found) {
        setSelectedItemId(found.id);
        setActiveCategory(found.category);
      }
    }
  }, [preselectedParam]);

  const selectedItem = PAYMENT_ITEMS.find((item) => item.id === selectedItemId) || PAYMENT_ITEMS[0];

  const filteredItems = activeCategory === "All"
    ? PAYMENT_ITEMS
    : PAYMENT_ITEMS.filter((item) => item.category === activeCategory);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Process Payment
  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.phone.trim()) {
      setErrorMessage("Please enter your Singapore mobile / WhatsApp number.");
      return;
    }

    // -------------------------------------------------------------------------
    // METHOD 1: STRIPE CHECKOUT (Credit/Debit Card, Apple Pay, Google Pay)
    // -------------------------------------------------------------------------
    if (selectedMethod === "card") {
      setIsProcessing(true);
      try {
        const payload = {
          items: [
            {
              id: selectedItem.id,
              productId: selectedItem.id,
              name: selectedItem.name,
              price: selectedItem.price,
              image: selectedItem.category === "Merchandise" ? "/2.webp" : "/1.webp",
              quantity: 1,
              category: selectedItem.category === "Merchandise" ? "Bags & Accessories" : "Inline Skates",
            },
          ],
          customer: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: selectedItem.category === "Trial" ? "Jurong Lake Gardens Hub" : formData.venue,
            postalCode: "Singapore",
            deliveryNotes: selectedItem.category === "Trial"
              ? `LMS 1-Hour Trial: ${trialDate} at ${selectedSlot?.time} (${selectedSlot?.dayFull || selectedSlot?.day}) at Jurong Lake Gardens. Skates & full gear loan included.`
              : `Payment For: ${selectedItem.name} (S$${selectedItem.price}) | Notes: ${formData.notes || "Standard order"}`,
          },
          subtotal: selectedItem.price,
          shipping: 0,
          total: selectedItem.price,
        };

        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to initialize Stripe checkout.");
        }

        // Redirect to Stripe Checkout or test order success
        const isTrialPlan = selectedItem.category === "Trial" || selectedItem.name?.toLowerCase().includes("trial");
        if (data.url) {
          window.location.href = data.url;
        } else if (data.orderId) {
          window.location.href = `/shop/success?order_id=${data.orderId}&simulated=true${isTrialPlan ? "&type=trial" : ""}`;
        }
      } catch (err: any) {
        console.error("Stripe Checkout error:", err);
        setErrorMessage(err.message || "Failed to connect to Stripe. Please try again.");
        setIsProcessing(false);
      }
      return;
    }

    // -------------------------------------------------------------------------
    // METHOD 2: PAYNOW CONFIRMATION
    // -------------------------------------------------------------------------
    if (selectedMethod === "paynow") {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setPaynowSubmitted(true);
      }, 1000);
      return;
    }

    // -------------------------------------------------------------------------
    // METHOD 3: WHATSAPP DIRECT COORDINATION
    // -------------------------------------------------------------------------
    if (selectedMethod === "whatsapp") {
      const sessionSchedule = selectedItem.category === "Trial"
        ? `• Scheduled LMS Session: ${trialDate} at ${selectedSlot?.time} (${selectedSlot?.dayFull || selectedSlot?.day})`
        : "";

      const message = `Hi DreamSkates Academy! I would like to enroll/pay for:
• Item: ${selectedItem.name}
• Amount: S$ ${selectedItem.price}
• Student/Parent: ${formData.name}
• Mobile: ${formData.phone}
• Email: ${formData.email}
• Venue: ${selectedItem.category === "Trial" ? "Jurong Lake Gardens Hub" : formData.venue}
${sessionSchedule}
${formData.notes ? `• Notes: ${formData.notes}` : ""}`;

      const waUrl = `https://wa.me/6588549745?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank");
    }
  };

  if (paynowSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 pt-36 pb-24 flex items-center justify-center px-4 font-sans">
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center max-w-lg w-full border border-slate-200 shadow-2xl space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle size={36} />
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full inline-block">
            PayNow Order Registered
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic">
            Thank You, {formData.name}!
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Please complete your PayNow transfer of <b>S$ {selectedItem.price}</b> to:
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-left space-y-1.5 font-mono">
            <div><span className="text-slate-400">UEN:</span> <strong className="text-blue-600 font-bold text-sm">53497280B</strong> (DREAMSKATES)</div>
            <div><span className="text-slate-400">Amount:</span> <strong>S$ {selectedItem.price}.00</strong></div>
            <div><span className="text-slate-400">Reference:</span> <strong>{formData.name.toUpperCase()} {formData.phone.slice(-4)}</strong></div>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/6588549745?text=${encodeURIComponent(`Hi DreamSkates, I have registered via PayNow for ${selectedItem.name} (S$${selectedItem.price}). Student: ${formData.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <MessageCircle size={15} />
              <span>Send Screenshot on WhatsApp</span>
            </a>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "/")}
              className="rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Return Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/30 text-slate-900 pt-28 pb-24 font-sans relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-100/70 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-10 w-[450px] h-[300px] bg-sky-100/60 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider shadow-sm">
            <Sparkles size={14} className="text-blue-600 animate-pulse" />
            <span>Official Stripe Payment Portal • 100% Secure</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase italic tracking-tight text-slate-900 leading-[1.08]">
            Pay For <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">Trials, Lessons &amp; Gear</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Fast, secure checkout via <b>Stripe</b> (Visa, Mastercard, Amex, Apple Pay) or Singapore <b>PayNow</b>.
            Experience our signature <b>1-Hour Trial Lesson for just S$ 40</b> with all pro skate gear included!
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {(["All", "Trial", "Lessons", "Merchandise"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 scale-105"
                  : "bg-white text-slate-600 hover:text-blue-600 hover:bg-slate-50 border border-slate-200 shadow-sm"
              }`}
            >
              {cat === "Trial" ? "1-Hour Trial ($40)" : cat}
            </button>
          ))}
        </div>

        {/* Main Grid: Item Selection & Payment Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ITEM PICKER & DETAILS (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Items List */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block px-1">
                Step 1: Choose Your Session, Course, or Gear
              </span>

              <div className="grid gap-3">
                {filteredItems.map((item) => {
                  const isSelected = selectedItemId === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItemId(item.id)}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                        isSelected
                          ? "bg-blue-50/70 border-blue-600 shadow-md shadow-blue-500/10"
                          : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 shadow-sm"
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-600 to-cyan-500" />
                      )}

                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm sm:text-base font-black text-slate-900">
                              {item.name}
                            </h3>
                            {item.badge && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 border border-blue-200">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          
                          {item.duration && (
                            <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold">
                              <Clock size={13} />
                              <span>{item.duration}</span>
                            </div>
                          )}

                          <p className="text-xs text-slate-600 leading-relaxed max-w-lg">
                            {item.description}
                          </p>
                        </div>

                        {/* Price Tag */}
                        <div className="text-right shrink-0">
                          <span className="text-xl sm:text-2xl font-black text-slate-900 block">
                            S$ {item.price}
                          </span>
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                            SGD Net
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Student & Contact Form */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-lg shadow-slate-200/50">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Step 2: Student &amp; Contact Information
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="qp-name" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Student / Parent Name *
                  </Label>
                  <Input
                    id="qp-name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g. Leo Tan / Sarah Lee"
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="qp-phone" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Singapore Mobile (WhatsApp) *
                  </Label>
                  <Input
                    id="qp-phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="e.g. +65 9123 4567"
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="qp-email" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Email Address (For Confirmation) *
                  </Label>
                  <Input
                    id="qp-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="parent@example.com"
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 rounded-xl"
                  />
                </div>

                {selectedItem.category === "Trial" ? (
                  <div>
                    <Label className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Training Hub
                    </Label>
                    <div className="w-full px-3.5 py-2.5 bg-blue-50/60 border border-blue-200 text-blue-900 rounded-xl text-xs font-bold flex items-center gap-1.5">
                      <MapPin size={13} className="text-blue-600 shrink-0" />
                      <span>Jurong Lake Gardens Hub</span>
                      <span className="ml-auto text-[9px] font-black uppercase tracking-wider bg-blue-600 text-white px-2 py-0.5 rounded-full">
                        Only Location
                      </span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Label htmlFor="qp-venue" className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Delivery / Training Destination
                    </Label>
                    <select
                      id="qp-venue"
                      value={formData.venue}
                      onChange={(e) => handleInputChange("venue", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500 focus:bg-white"
                    >
                      {TRAINING_HUBS.map((hub) => (
                        <option key={hub} value={hub} className="bg-white text-slate-900">
                          {hub}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Concrete LMS Timeslot Selection (Matching Style 1 - No Open Ended Input) */}
              {selectedItem.category === "Trial" ? (
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label htmlFor="qp-trial-date" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <Calendar size={13} className="text-blue-600" />
                        <span>Trial Date *</span>
                      </Label>
                      <span className="text-[11px] font-black text-blue-700">
                        {getDayDetails(trialDate).formattedLabel}
                      </span>
                    </div>
                    <Input
                      id="qp-trial-date"
                      type="date"
                      value={trialDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => {
                        const newDate = e.target.value;
                        setTrialDate(newDate);
                        const times = getAvailableTimesForDate(newDate, availableSlots);
                        if (times.length > 0) {
                          setSelectedSlot(times[0]);
                        }
                      }}
                      className="bg-slate-50 border-slate-200 text-slate-900 rounded-xl font-bold text-xs"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-2">
                      Select Available Time Slot for {getDayDetails(trialDate).dayFull}:
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {getAvailableTimesForDate(trialDate, availableSlots).map((slot) => {
                        const isSelected = selectedSlot?.time === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-blue-600 border-blue-600 text-white shadow-sm ring-2 ring-blue-500/20 font-black"
                                : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 font-bold"
                            }`}
                          >
                            <span className="text-xs font-black block">
                              {slot.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <Label htmlFor="qp-date" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Order Delivery / Size Notes (Optional)
                  </Label>
                  <Input
                    id="qp-date"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="e.g. Shoe size EU 38, gate code, or delivery instructions"
                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 rounded-xl"
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: PAYMENT METHODS & CHECKOUT (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Payment Method Selector */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-4 shadow-lg shadow-slate-200/50">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Step 3: Select Payment Method
              </span>

              {/* Stripe Option */}
              <div
                onClick={() => setSelectedMethod("card")}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedMethod === "card"
                    ? "border-blue-600 bg-blue-50/70 shadow-md shadow-blue-500/10"
                    : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <span className="font-bold text-sm text-slate-900">Credit / Debit Card (Stripe)</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-100 border border-blue-200 px-2 py-0.5 rounded-full">
                    Recommended
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Secured by Stripe. Supports Visa, Mastercard, American Express, Apple Pay &amp; Google Pay with instant enrollment confirmation.
                </p>
                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-200 text-[10px] text-slate-500">
                  <Shield size={12} className="text-emerald-600" />
                  <span>Stripe 256-bit Encrypted Checkout</span>
                </div>
              </div>

              {/* PayNow Option */}
              <div
                onClick={() => setSelectedMethod("paynow")}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedMethod === "paynow"
                    ? "border-blue-600 bg-blue-50/70 shadow-md shadow-blue-500/10"
                    : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-emerald-600" />
                    <span className="font-bold text-sm text-slate-900">PayNow / SGQR (Singapore)</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">UEN: 53497280B</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Instant bank transfer via Singapore PayNow to UEN 53497280B (DREAMSKATES). Zero transaction fees.
                </p>
              </div>

              {/* WhatsApp Option */}
              <div
                onClick={() => setSelectedMethod("whatsapp")}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedMethod === "whatsapp"
                    ? "border-blue-600 bg-blue-50/70 shadow-md shadow-blue-500/10"
                    : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-emerald-600" />
                    <span className="font-bold text-sm text-slate-900">WhatsApp Direct Assist</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Coordinate session timings and payment directly with our coaching manager via WhatsApp (+65 8854 9745).
                </p>
              </div>
            </div>

            {/* Summary & Submit Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl shadow-slate-200/60 backdrop-blur-xl">
              <h3 className="text-base font-black uppercase italic tracking-wide text-slate-900 border-b border-slate-100 pb-3">
                Order &amp; Payment Summary
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-start text-slate-700">
                  <span className="max-w-[200px] font-medium">{selectedItem.name}</span>
                  <span className="font-black text-slate-900 text-sm">S$ {selectedItem.price}.00</span>
                </div>

                {selectedItem.duration && (
                  <div className="flex justify-between text-slate-500 text-[11px]">
                    <span>Session Duration:</span>
                    <span className="text-blue-600 font-bold">{selectedItem.duration}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Equipment / Skates Rental:</span>
                  <span className="text-emerald-600 font-bold">100% Free / Included</span>
                </div>

                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Processing Fee:</span>
                  <span className="text-slate-500 font-medium">S$ 0.00</span>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm">
                  <span className="font-black uppercase text-slate-900">Total Amount</span>
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                    S$ {selectedItem.price}.00 SGD
                  </span>
                </div>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-2 text-rose-700 text-xs">
                  <AlertCircle size={15} className="text-rose-500 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Main Submit Action */}
              <form onSubmit={handleSubmitPayment}>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : selectedMethod === "card" ? (
                    <>
                      <CreditCard size={17} />
                      <span>Proceed to Stripe Checkout (S$ {selectedItem.price})</span>
                    </>
                  ) : selectedMethod === "paynow" ? (
                    <>
                      <Smartphone size={17} />
                      <span>Confirm PayNow Transfer (S$ {selectedItem.price})</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle size={17} />
                      <span>Chat on WhatsApp (S$ {selectedItem.price})</span>
                    </>
                  )}
                </button>
              </form>

              {/* Trust Badges */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} className="text-emerald-600" />
                  Instant Confirmation
                </span>
                <span className="flex items-center gap-1">
                  <Shield size={12} className="text-blue-600" />
                  Stripe PCI-DSS Compliant
                </span>
                <span className="flex items-center gap-1">
                  <PackageCheck size={12} className="text-cyan-600" />
                  Gear Loan Free
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuickPayPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900 font-sans">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-cyan-500 rounded-full animate-spin mb-3" />
      </div>
    }>
      <QuickPayContent />
    </Suspense>
  );
}
