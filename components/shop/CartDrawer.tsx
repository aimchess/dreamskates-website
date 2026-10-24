"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  Sparkles 
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    amountToFreeShipping,
    freeShippingThreshold,
  } = useCart();

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  const freeShippingPercentage = Math.min(
    100,
    Math.round((cartSubtotal / freeShippingThreshold) * 100)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Slide-over Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-100 font-sans"
          >
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 uppercase italic tracking-tight text-lg leading-none">
                    Your Skate Cart
                  </h3>
                  <span className="text-xs font-bold text-slate-500">
                    {cartCount} {cartCount === 1 ? "item" : "items"} selected
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="p-4 bg-gradient-to-r from-blue-50 via-cyan-50 to-indigo-50 border-b border-blue-100/60">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1.5 text-blue-900">
                  <Truck size={14} className="text-blue-600" />
                  {amountToFreeShipping === 0 ? (
                    <span className="text-emerald-700 font-extrabold">
                      🎉 You unlocked FREE Islandwide Delivery!
                    </span>
                  ) : (
                    <span>
                      Add <strong className="text-blue-700">SGD ${amountToFreeShipping.toFixed(2)}</strong> more for FREE Shipping!
                    </span>
                  )}
                </span>
                <span className="text-[11px] font-extrabold text-blue-600">
                  {freeShippingPercentage}%
                </span>
              </div>
              <div className="w-full h-2 bg-blue-200/60 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${freeShippingPercentage}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 divide-y divide-slate-100">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-400 flex items-center justify-center border-2 border-dashed border-blue-200">
                    <ShoppingBag size={36} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 uppercase italic">
                      Your Cart Is Empty
                    </h4>
                    <p className="text-xs text-slate-500 max-w-xs mt-1">
                      Check out our pro inline skates, certified protective gear, and LED luminous wheels!
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-2 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
                  >
                    <span>Browse Skate Shop</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="py-4 flex gap-3.5 items-center first:pt-0 last:pb-0">
                    {/* Item Thumbnail */}
                    <div className="w-18 h-18 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden shrink-0 flex items-center justify-center p-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-slate-900 line-clamp-1 leading-tight mb-1">
                        {item.name}
                      </h4>
                      
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        {item.selectedSize && (
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            {item.selectedSize}
                          </span>
                        )}
                        {item.selectedColor && (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 truncate max-w-[120px]">
                            {item.selectedColor}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-blue-600">
                          SGD ${(item.price * item.quantity).toFixed(2)}
                        </span>

                        {/* Quantity Counter */}
                        <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2 text-xs font-black text-slate-900 min-w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete Item */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50/80 space-y-3.5">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">
                      SGD ${cartSubtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Islandwide Delivery</span>
                    <span className="font-bold">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-600 uppercase font-extrabold">FREE</span>
                      ) : (
                        `SGD $${shippingFee.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span className="uppercase tracking-tight">Total</span>
                    <span className="text-blue-600">
                      SGD ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest italic flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25 active:scale-98 transition-all"
                >
                  <span>Proceed to Stripe Checkout</span>
                  <ArrowRight size={15} />
                </Link>

                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-400 font-semibold">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    <span>Stripe 256-bit Secure</span>
                  </span>
                  <span>•</span>
                  <span>7-Day Sizing Exchange</span>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
