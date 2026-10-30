"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ArrowRight, 
  ShoppingBag, 
  MessageCircle, 
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  HelpCircle,
  Home,
  Check
} from "lucide-react";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
  image?: string;
  productId?: string;
}

interface OrderData {
  id: string;
  customerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  items?: OrderItem[];
  total?: number;
  paymentMethod?: string;
  createdAt?: string;
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id") || `DS-${Date.now().toString().slice(-6)}`;
  const isSimulated = searchParams.get("simulated") === "true";
  const typeParam = searchParams.get("type");

  const [order, setOrder] = useState<OrderData | null>(null);
  const [isLoadingOrder, setIsLoadingOrder] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    if (orderId) {
      setIsLoadingOrder(true);
      fetch(`/api/orders/${orderId}`)
        .then((res) => {
          if (res.ok) return res.json();
          return null;
        })
        .then((data) => {
          if (isMounted && data) {
            setOrder(data);
          }
        })
        .catch((err) => {
          console.warn("Unable to fetch order details:", err);
        })
        .finally(() => {
          if (isMounted) setIsLoadingOrder(false);
        });
    } else {
      setIsLoadingOrder(false);
    }
    return () => {
      isMounted = false;
    };
  }, [orderId]);

  // Check if this is a trial lesson booking
  const isTrial = 
    typeParam === "trial" ||
    order?.items?.some(
      (item) =>
        item.id?.includes("trial") ||
        item.productId?.includes("trial") ||
        item.name?.toLowerCase().includes("trial")
    ) ||
    (order?.address && order.address.toLowerCase().includes("jurong"));

  // Trial item name if available
  const trialItem = order?.items?.find(
    (i) => i.id?.includes("trial") || i.name?.toLowerCase().includes("trial")
  );

  const whatsappMessage = isTrial
    ? `Hi DreamSkates Academy! I booked a 1-Hour Trial Lesson (Order: ${orderId}${order?.customerName ? `, Skater: ${order.customerName}` : ""}). Looking forward to the session at Jurong Lake Gardens!`
    : `Hi DreamSkates Academy! I have an inquiry regarding my order ${orderId}.`;

  const whatsappUrl = `https://wa.me/6588549745?text=${encodeURIComponent(whatsappMessage)}`;

  // While checking order details in background (if type wasn't explicitly passed in URL)
  if (isLoadingOrder && !typeParam) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-4">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-400 mb-4" />
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 animate-pulse">
          Confirming booking details...
        </p>
      </div>
    );
  }

  // =========================================================================
  // RENDER: TRIAL LESSON CONFIRMATION SCREEN
  // =========================================================================
  if (isTrial) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-28 pb-24 font-sans flex items-center justify-center px-4 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 text-center max-w-2xl w-full border border-cyan-500/20 shadow-2xl relative overflow-hidden text-white z-10">
          
          {/* Top glowing bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 animate-pulse" />

          {/* Celebration / Confirmed badge */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-500 to-emerald-400 text-slate-950 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-cyan-500/25 border-4 border-slate-900">
            <CheckCircle2 size={42} className="stroke-[2.5]" />
          </div>

          <div className="relative z-10 space-y-3 mb-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-[11px] font-black uppercase tracking-wider">
              <Sparkles size={13} className="text-cyan-400 animate-pulse" />
              <span>Trial Class Confirmed • LMS Synced</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight leading-tight">
              You&apos;re Ready To <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">Skate!</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-lg mx-auto leading-relaxed">
              Your 1-Hour Trial Lesson has been booked with DreamSkates Academy. All pro skates and protective safety gear are reserved for you at Jurong Lake Gardens!
            </p>

            {/* Session Reference & Details Box */}
            <div className="mt-5 p-5 rounded-2xl bg-slate-950/60 border border-slate-800 text-left space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">
                    Booking Reference
                  </span>
                  <span className="font-black text-xl text-cyan-400 tracking-wider">
                    {orderId}
                  </span>
                </div>
                {order?.customerName && (
                  <div className="sm:text-right">
                    <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">
                      Skater / Contact
                    </span>
                    <span className="font-bold text-sm text-slate-200">
                      {order.customerName}
                    </span>
                  </div>
                )}
              </div>

              {trialItem?.name && (
                <div className="text-xs text-slate-300 font-semibold bg-cyan-950/40 border border-cyan-800/40 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
                  <Calendar size={14} className="text-cyan-400 shrink-0" />
                  <span>{trialItem.name}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="flex items-start gap-2.5 text-slate-300">
                  <MapPin size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Jurong Lake Gardens Hub</strong>
                    <span className="text-slate-400 text-[11px]">Rainforest Pavilion Training Area</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-slate-300">
                  <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Complimentary Gear Loan</strong>
                    <span className="text-slate-400 text-[11px]">Pro skates, helmet &amp; all safety guards</span>
                  </div>
                </div>
              </div>

              {isSimulated && (
                <div className="text-[10px] text-amber-400 font-bold text-center pt-1 border-t border-slate-800/60">
                  ⚡ Stripe Test Mode Checkout • Order saved to academy roster
                </div>
              )}
            </div>
          </div>

          {/* Next steps timeline */}
          <div className="relative z-10 bg-slate-950/40 rounded-2xl p-5 border border-slate-800 text-left space-y-3.5 mb-7 text-xs text-slate-300">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black text-xs shrink-0 mt-0.5 border border-cyan-500/30">
                1
              </div>
              <div>
                <strong className="text-white block font-bold">Rainforest Pavilion Training Grounds</strong>
                <span className="text-slate-400">
                  Arrive 10 minutes prior to session time at Jurong Lake Gardens. Our head coach will assist with personalized skate &amp; helmet fitting.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-black text-xs shrink-0 mt-0.5 border border-blue-500/30">
                2
              </div>
              <div>
                <strong className="text-white block font-bold">100% Sanitized Equipment Included</strong>
                <span className="text-slate-400">
                  All equipment is thoroughly sanitized and provided on-site. Skaters just need comfortable sports attire and tall socks.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xs shrink-0 mt-0.5 border border-emerald-500/30">
                3
              </div>
              <div>
                <strong className="text-white block font-bold">Self-Service Rescheduling via LMS</strong>
                <span className="text-slate-400">
                  Your trial is synced directly with our LMS schedule. If you need to adjust your booking, reschedule with advance notice through the student portal.
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-3.5 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/30 active:scale-95 transition-all"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp (+65 8854 9745)</span>
            </a>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3.5 rounded-full font-black text-xs uppercase tracking-wider border border-slate-700 active:scale-95 transition-all"
            >
              <Home size={15} />
              <span>Return Home</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER: SHOP MERCHANDISE ORDER CONFIRMATION SCREEN
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24 font-sans flex items-center justify-center px-4">
      <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 text-center max-w-xl w-full border border-slate-200/80 shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-36 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Celebration Icon */}
        <div className="relative z-10 w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20 border-2 border-emerald-200">
          <CheckCircle2 size={44} className="stroke-[2.5]" />
        </div>

        <div className="relative z-10 space-y-3 mb-8">
          <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black uppercase tracking-wider">
            Payment Confirmed
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase italic tracking-tight">
            Thank You For Your Order!
          </h1>
          
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
            Your payment has been successfully processed through Stripe. We are prepping your pro skating equipment for courier delivery.
          </p>

          <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">
              Order Reference Number
            </span>
            <span className="font-black text-lg text-blue-600 tracking-wider">
              {orderId}
            </span>
            {isSimulated && (
              <span className="block text-[10px] text-amber-700 font-bold mt-1">
                (Stripe Test Mode Simulated Checkout)
              </span>
            )}
          </div>
        </div>

        {/* What to expect timeline */}
        <div className="relative z-10 bg-slate-50/80 rounded-2xl p-5 border border-slate-100 text-left space-y-3 mb-8 text-xs text-slate-600">
          <div className="flex items-start gap-3">
            <Package size={16} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">1. Order Packing &amp; Quality Inspection</strong>
              <span>Our gear specialists verify wheel durometer, bearings, and sizing.</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck size={16} className="text-cyan-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">2. Islandwide Delivery (1-2 Days)</strong>
              <span>You will receive an SMS tracking notification before doorstep delivery.</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">3. 7-Day Free Size Exchange</strong>
              <span>If your child needs a different skate size, exchange it free at any DreamSkates weekend hub!</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
          >
            <ShoppingBag size={15} />
            <span>Continue Shopping</span>
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-full font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all"
          >
            <MessageCircle size={15} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
