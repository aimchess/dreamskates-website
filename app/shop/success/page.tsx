"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ArrowRight, 
  ShoppingBag, 
  MessageCircle, 
  ShieldCheck 
} from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id") || `DS-${Date.now().toString().slice(-6)}`;
  const isSimulated = searchParams.get("simulated") === "true";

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
            href="https://wa.me/6584258329"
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
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
