"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  Search, 
  User, 
  Calendar, 
  ArrowRight, 
  Mail, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Trophy, 
  Sparkles,
  BookOpen
} from "lucide-react";
import BlogBanner from "@/components/ui/blogBanner";
import { BlogPost } from "@/lib/types/blog";

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadBlogs() {
      try {
        setLoading(true);
        const res = await fetch("/api/blogs", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setBlogs(data);
        }
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  const categories = ["All", ...Array.from(new Set(blogs.map((b) => b.category).filter(Boolean)))];

  const filteredPosts = blogs.filter((post) => {
    const matchesCategory = filter === "All" || post.category === filter;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white font-sans selection:bg-blue-600 selection:text-white overflow-hidden min-h-screen">
      
      {/* Banner */}
      <BlogBanner />

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
          
          {/* Filters & Search Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 sm:mb-16 border-y border-slate-100 py-6 sm:py-8">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                    filter === cat 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 bg-slate-50 rounded-2xl font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all border border-slate-200/80" 
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-center justify-center py-20 text-slate-400">
              <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mr-3" />
              <span className="font-bold text-sm">Loading articles...</span>
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredPosts.length === 0 && (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200/80 p-8 max-w-xl mx-auto">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-black uppercase italic text-slate-700">No articles found</h3>
              <p className="text-xs text-slate-400 mt-1">Try adjusting your search terms or category filter.</p>
            </div>
          )}

          {/* Blog Grid */}
          {!loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <motion.article 
                    layout 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, scale: 0.95 }} 
                    key={post.id} 
                    className="flex flex-col group h-full bg-white rounded-3xl border border-slate-100 p-4 sm:p-5 hover:shadow-xl hover:border-blue-200 transition-all"
                  >
                    <Link href={`/blogs/${post.slug}`} className="flex flex-col h-full">
                      {/* Image Container */}
                      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 shadow-sm bg-slate-100">
                        <img 
                          src={post.image} 
                          alt={post.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider text-slate-900 border border-white shadow-xs">
                          {post.category}
                        </div>
                      </div>

                      {/* Meta & Title */}
                      <div className="space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                            <span className="flex items-center gap-1.5"><Calendar className="text-blue-600 w-3.5 h-3.5" /> {post.date}</span>
                            <span className="flex items-center gap-1.5"><User className="text-blue-600 w-3.5 h-3.5" /> {post.author}</span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase italic tracking-tight leading-snug group-hover:text-blue-600 transition-colors mb-2">
                            {post.title}
                          </h3>
                          
                          <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed line-clamp-3">
                            {post.desc}
                          </p>
                        </div>
                        
                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-blue-600 group-hover:translate-x-1 transition-transform">
                            Read Article <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}