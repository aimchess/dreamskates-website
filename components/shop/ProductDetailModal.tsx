"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Star, 
  ShoppingBag, 
  Check, 
  ShieldCheck, 
  Truck, 
  RefreshCw, 
  Award, 
  Minus, 
  Plus, 
  CheckCircle2, 
  ArrowRight 
} from "lucide-react";
import { Product } from "@/lib/types/product";
import { useCart } from "@/context/CartContext";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState(false);

  // Sync initial size & color when product changes
  React.useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      setQuantity(1);
      setIsAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    onClose();
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[250] flex items-center justify-center p-3 sm:p-5 font-sans overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 280 }}
          className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden z-10 border border-slate-100 max-h-[92vh] flex flex-col my-auto"
        >
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-100/90 text-slate-700 hover:bg-slate-900 hover:text-white transition-all shadow-sm cursor-pointer"
            aria-label="Close details"
          >
            <X size={18} />
          </button>

          {/* Modal Content Scroll Area */}
          <div className="overflow-y-auto flex-1 p-6 sm:p-9">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* LEFT 5 COLS: High-res Product Image */}
              <div className="md:col-span-5 space-y-4">
                <div className="relative aspect-square w-full rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center p-3 shadow-inner">
                  {product.badge && (
                    <span className="absolute top-4 left-4 z-10 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-xl bg-blue-600 text-white shadow-md">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>

                {/* Trust Badges Bar */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-blue-600 shrink-0" />
                    <span className="font-semibold">Free Singapore Courier over SGD $80</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RefreshCw size={14} className="text-emerald-600 shrink-0" />
                    <span className="font-semibold">7-Day Sizing Exchange at Academy Rinks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-amber-500 shrink-0" />
                    <span className="font-semibold">100% ICP Certified &amp; Coach Tested</span>
                  </div>
                </div>
              </div>

              {/* RIGHT 7 COLS: Product Specifications & Add to Cart */}
              <div className="md:col-span-7 space-y-5">
                
                {/* Category & Star Rating */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-slate-400 font-normal">({product.reviewCount} customer reviews)</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight leading-snug">
                  {product.name}
                </h2>

                {/* Pricing Block */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-blue-600 tracking-tight">
                    SGD ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-slate-400 line-through font-medium">
                      SGD ${product.originalPrice}
                    </span>
                  )}
                  {product.stock > 0 ? (
                    <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      In Stock ({product.stock} units)
                    </span>
                  ) : (
                    <span className="text-xs font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                  {product.description}
                </p>

                {/* Features list */}
                {product.features && product.features.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-900">
                      Key Highlights:
                    </h4>
                    <ul className="space-y-1">
                      {product.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                        Choose Size:
                      </span>
                      <span className="text-[11px] text-blue-600 font-bold">
                        Selected: {selectedSize}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                            selectedSize === size
                              ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-102"
                              : "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200/80"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Selection (if applicable) */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-800 block">
                      Color Variant:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            selectedColor === color
                              ? "bg-slate-900 text-white shadow-sm"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity and Actions */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-xs font-black text-slate-900 min-w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                        className="p-2 text-slate-600 hover:bg-slate-200 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!product.inStock || product.stock <= 0}
                      className={`flex-1 py-4 px-6 rounded-2xl font-black text-xs uppercase tracking-wider italic flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-98 ${
                        isAdded
                          ? "bg-emerald-600 text-white shadow-emerald-500/25"
                          : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25"
                      } disabled:opacity-50`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={16} />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} />
                          <span>Add to Cart &bull; SGD ${(product.price * quantity).toFixed(2)}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      disabled={!product.inStock || product.stock <= 0}
                      className="flex-1 py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-wider italic flex items-center justify-center gap-2 shadow-md active:scale-98 cursor-pointer disabled:opacity-50 transition-all"
                    >
                      <span>Checkout Now</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                {/* Technical Specs Table */}
                {product.specs && Object.keys(product.specs).length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2">
                      Technical Specifications:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-[10px] font-black uppercase text-slate-400 block">
                            {key}
                          </span>
                          <span className="font-bold text-slate-800">{String(val)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
