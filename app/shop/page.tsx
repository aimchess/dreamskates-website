"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  ShoppingBag, 
  X, 
  Check, 
  Truck, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import ShopBanner from "@/components/shop/ShopBanner";
import ProductCard from "@/components/shop/ProductCard";
import ProductDetailModal from "@/components/shop/ProductDetailModal";
import { Product, ProductCategory } from "@/lib/types/product";
import { useCart } from "@/context/CartContext";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Inline Skates",
  "Protective Gear",
  "Wheels & Bearings",
  "Bags & Accessories",
  "Academy Apparel"
];

export default function ShopPage() {
  const { cartCount, cartTotal, setIsCartOpen } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  // Fetch products from API
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const res = await fetch("/api/products", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // Filter & sort products
  const filteredProducts = products.filter((product) => {
    // Category filter
    if (selectedCategory !== "All" && product.category !== selectedCategory) {
      return false;
    }

    // In stock only filter
    if (inStockOnly && (!product.inStock || product.stock <= 0)) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    // Featured default
    return (b.badge ? 1 : 0) - (a.badge ? 1 : 0);
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 selection:bg-blue-600 selection:text-white">
      
      {/* SHOP BANNER */}
      <ShopBanner />

      {/* MAIN CATALOG CONTAINER */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-10 sm:pt-14">
        
        {/* CONTROLS BAR: SEARCH & FILTERS */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-md shadow-slate-100 mb-10 space-y-5">
          
          {/* Search bar & Sort Controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skates, helmets, triple-pads, wheels, bearings..."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Sort & In-Stock Toggles */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 hidden sm:inline">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 focus:bg-white focus:border-blue-600 outline-none cursor-pointer"
                >
                  <option value="featured">Featured &amp; Staff Picks</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                </select>
              </div>

              {/* In-Stock Toggle */}
              <button
                type="button"
                onClick={() => setInStockOnly(!inStockOnly)}
                className={`px-3.5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                  inStockOnly
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${inStockOnly ? "bg-white" : "bg-emerald-500"}`} />
                <span>In Stock Only</span>
              </button>

            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide touch-pan-x">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-102"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* RESULTS BAR */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Showing <strong className="text-slate-900 font-black">{filteredProducts.length}</strong> skating products
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>

          {(searchQuery || selectedCategory !== "All" || inStockOnly) && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setInStockOnly(false);
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 underline cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* PRODUCTS GRID */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl p-5 border border-slate-200 animate-pulse space-y-4">
                <div className="aspect-square bg-slate-100 rounded-2xl" />
                <div className="h-4 bg-slate-100 rounded w-2/3" />
                <div className="h-4 bg-slate-100 rounded w-full" />
                <div className="h-8 bg-slate-100 rounded-xl" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <ShoppingBag size={28} />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase italic">
              No matching products found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search terms or resetting filters to browse all our inline skates and protective gear.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setInStockOnly(false);
              }}
              className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-black text-xs uppercase tracking-wider shadow-md hover:bg-blue-700 transition-all cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={(p) => setActiveModalProduct(p)}
              />
            ))}
          </div>
        )}

        {/* BOTTOM WHY BUY FROM DREAMSKATES BANNER */}
        <div className="mt-20 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 rounded-[2.5rem] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-blue-500/20">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-cyan-400 flex items-center justify-center mx-auto md:mx-0 mb-3">
                <Truck size={24} />
              </div>
              <h4 className="text-lg font-black uppercase italic tracking-tight">
                Singapore Islandwide Courier
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fast 1-2 business day tracked courier delivery. Free islandwide shipping on all orders SGD $80 and above.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-emerald-400 flex items-center justify-center mx-auto md:mx-0 mb-3">
                <ShieldCheck size={24} />
              </div>
              <h4 className="text-lg font-black uppercase italic tracking-tight">
                7-Day Sizing Guarantee
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Unsure about shoe size? Bring new skates to any weekend DreamSkates hub (ECP, Bishan, Clementi, Jurong) for free fitting exchange.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-amber-400 flex items-center justify-center mx-auto md:mx-0 mb-3">
                <Sparkles size={24} />
              </div>
              <h4 className="text-lg font-black uppercase italic tracking-tight">
                Certified ICP Safety
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every skate model and protective pad sold is actively tested and recommended by our certified coaching faculty.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* FLOATING CART BUTTON (STICKY BOTTOM RIGHT) */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-3.5 rounded-full shadow-2xl shadow-blue-500/40 active:scale-95 transition-all border border-blue-400/40 cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-pink-500 text-white text-[10px] font-black flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            </div>
            <div className="text-left font-black">
              <span className="text-[10px] uppercase text-cyan-200 block leading-none">View Cart</span>
              <span className="text-xs tracking-tight">SGD ${cartTotal.toFixed(2)}</span>
            </div>
            <ArrowRight size={14} className="opacity-80" />
          </button>
        </div>
      )}

      {/* PRODUCT DETAIL MODAL */}
      <ProductDetailModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
      />

    </div>
  );
}
