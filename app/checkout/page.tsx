"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ShoppingBag, 
  ArrowLeft, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Truck, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, shippingFee, cartTotal, clearCart } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    postalCode: "",
    unitNumber: "",
    deliveryNotes: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (cart.length === 0) {
      setErrorMessage("Your cart is empty. Please add products before checking out.");
      return;
    }

    if (!customer.name || !customer.email || !customer.phone || !customer.address || !customer.postalCode) {
      setErrorMessage("Please fill in all required shipping address fields.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          customer,
          subtotal: cartSubtotal,
          shipping: shippingFee,
          total: cartTotal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Payment session creation failed");
      }

      // If Stripe or simulated order returns a redirect URL
      if (data.url) {
        clearCart();
        window.location.href = data.url;
      } else {
        const isTrialCart = cart.some(item => item.id?.includes("trial") || item.name?.toLowerCase().includes("trial"));
        router.push(`/shop/success?order_id=${data.orderId || "DS-SUCCESS"}${isTrialCart ? "&type=trial" : ""}`);
      }
    } catch (err: any) {
      console.error("Checkout submission failed:", err);
      setErrorMessage(err.message || "Failed to process payment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-20 font-sans flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center max-w-md w-full border border-slate-200/80 shadow-xl space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <ShoppingBag size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 uppercase italic">
            Your Cart is Empty
          </h2>
          <p className="text-xs text-slate-500">
            Please add your inline skates, protective gear, or accessories to your cart before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Return to Skate Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-28 sm:pt-36 pb-24 font-sans selection:bg-blue-600 selection:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link href="/shop" className="hover:text-blue-600 flex items-center gap-1">
            <ArrowLeft size={13} />
            <span>Back to Shop</span>
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-extrabold uppercase">Stripe Checkout</span>
        </div>

        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase italic tracking-tight">
            Order <span className="text-blue-600">Checkout</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Fast, secure checkout powered by Stripe. Tracked islandwide delivery across Singapore.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold flex items-center gap-2.5">
            <AlertCircle size={18} className="text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 7 COLS: SHIPPING & CUSTOMER DETAILS */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Customer Information Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
              <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <User size={16} />
                </div>
                <h3 className="font-black text-slate-900 uppercase italic text-base">
                  1. Customer Contact
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={customer.name}
                    onChange={handleChange}
                    placeholder="e.g. Jason Lim"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                      Email Address (for receipt) *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={customer.email}
                      onChange={handleChange}
                      placeholder="jason.lim@gmail.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                      WhatsApp / Mobile (+65) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={customer.phone}
                      onChange={handleChange}
                      placeholder="9123 4567"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Singapore Shipping Address Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
              <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <h3 className="font-black text-slate-900 uppercase italic text-base">
                  2. Singapore Delivery Address
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                    Street Address &amp; Building Name *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={customer.address}
                    onChange={handleChange}
                    placeholder="e.g. 10 Marine Parade Road, Parkway Parade"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                      Unit Number (Optional)
                    </label>
                    <input
                      type="text"
                      name="unitNumber"
                      value={customer.unitNumber}
                      onChange={handleChange}
                      placeholder="#08-12"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                      Singapore Postal Code (6 Digits) *
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={customer.postalCode}
                      onChange={handleChange}
                      placeholder="e.g. 449269"
                      maxLength={6}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 block mb-1">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    name="deliveryNotes"
                    value={customer.deliveryNotes}
                    onChange={handleChange}
                    rows={2}
                    placeholder="e.g. Leave at door riser or call upon arrival"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 outline-none text-xs sm:text-sm resize-none"
                  />
                </div>
              </div>
            </div>

            {/* 3. Payment Method: Stripe Guarantee */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
              <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CreditCard size={16} />
                </div>
                <h3 className="font-black text-slate-900 uppercase italic text-base">
                  3. Secure Stripe Payment
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <Lock size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-black text-slate-900 uppercase block">
                      Stripe 256-Bit SSL Gateway
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Visa, MasterCard, Amex, Apple Pay &amp; Google Pay
                    </span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 uppercase">
                  Verified
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT 5 COLS: ORDER SUMMARY & PAYMENT CTA */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl space-y-6 lg:sticky lg:top-28">
            
            <h3 className="font-black text-slate-900 uppercase italic text-lg pb-3 border-b border-slate-100">
              Order Summary ({cart.length} {cart.length === 1 ? "Item" : "Items"})
            </h3>

            {/* Items list */}
            <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="py-3 flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 p-1 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-black text-slate-900 truncate">
                      {item.name}
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Size: {item.selectedSize || "Standard"} &bull; Qty: {item.quantity}
                    </p>
                    <span className="text-xs font-black text-blue-600">
                      SGD ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Breakdown */}
            <div className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-600 font-medium">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-slate-900">
                  SGD ${cartSubtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Islandwide Tracked Courier</span>
                <span className="font-bold">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-extrabold uppercase">FREE</span>
                  ) : (
                    `SGD $${shippingFee.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-lg font-black text-slate-900 pt-3 border-t border-slate-200">
                <span className="uppercase">Total Amount</span>
                <span className="text-blue-600">SGD ${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest italic flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25 active:scale-98 transition-all cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <Lock size={15} />
                  <span>Pay SGD ${cartTotal.toFixed(2)} with Stripe</span>
                </>
              )}
            </button>

            <div className="space-y-2 pt-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                <span>Encrypted 256-bit checkout via Stripe Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={14} className="text-cyan-500 shrink-0" />
                <span>Dispatched within 24 hours across Singapore</span>
              </div>
            </div>

          </div>

        </form>

      </div>
    </div>
  );
}
