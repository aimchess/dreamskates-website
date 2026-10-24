"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ShoppingBag, Eye, Check, Sparkles } from "lucide-react";
import { Product } from "@/lib/types/product";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export default function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : "Standard"
  );
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={() => onOpenDetails(product)}
      className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
    >
      
      {/* Top Media Container */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden p-3 flex items-center justify-center">
        
        {/* Floating Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <span
              className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm ${
                product.badge === "Best Seller"
                  ? "bg-amber-400 text-slate-950 font-black"
                  : product.badge === "Staff Pick"
                  ? "bg-blue-600 text-white"
                  : product.badge === "Hot"
                  ? "bg-rose-500 text-white"
                  : product.badge === "Sale"
                  ? "bg-emerald-600 text-white"
                  : "bg-purple-600 text-white"
              }`}
            >
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Stock Status Badge */}
        {!product.inStock || product.stock <= 0 ? (
          <span className="absolute top-3 right-3 z-10 text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
            Out of Stock
          </span>
        ) : product.stock <= 5 ? (
          <span className="absolute top-3 right-3 z-10 text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
            Only {product.stock} left
          </span>
        ) : null}

        {/* Main Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="px-4 py-2 rounded-full bg-white/95 text-slate-900 font-extrabold text-xs uppercase tracking-wider shadow-xl flex items-center gap-1.5">
            <Eye size={14} />
            <span>Quick View</span>
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Category & Star Rating */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-black text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Size Selector Pills (if multiple sizes available) */}
        {product.sizes && product.sizes.length > 1 && (
          <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Select Size:
            </span>
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 4).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-2 py-1 text-[10px] font-extrabold rounded-lg border transition-all cursor-pointer ${
                    selectedSize === size
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {size}
                </button>
              ))}
              {product.sizes.length > 4 && (
                <span className="text-[10px] font-bold text-slate-400 self-center">
                  +{product.sizes.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price & Add to Cart Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-slate-900 tracking-tight">
                SGD ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through font-medium">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider block">
              In Stock &bull; SG Fast Courier
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock || product.stock <= 0}
            className={`py-2.5 px-3.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-md ${
              isAdded
                ? "bg-emerald-600 text-white shadow-emerald-500/25"
                : "bg-blue-600 hover:bg-slate-900 text-white shadow-blue-500/20"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isAdded ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
