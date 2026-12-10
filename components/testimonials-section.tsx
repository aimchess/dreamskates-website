"use client";

import React, { useState, useEffect } from "react";
import { 
  Star, 
  ThumbsUp, 
  MessageCircle, 
  MapPin, 
  Sparkles,
  ExternalLink 
} from "lucide-react";
import { Review } from "@/lib/types/review";

// Google 4-Color SVG Icon
function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Facebook Blue SVG Icon
function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

// Facebook "recommends" pill badge
function FacebookRecommendBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E7F3FF] text-[#1877F2] text-[10px] font-bold">
      <ThumbsUp className="w-3 h-3 fill-[#1877F2] text-[#1877F2]" />
      <span>recommends</span>
    </span>
  );
}

const DEFAULT_REVIEWS: Review[] = [
  {
    id: "rev-01",
    platform: "google",
    name: "Fiona Jeremy",
    avatar: "",
    badge: "Local Guide · 57 reviews",
    timeAgo: "5 months ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "Coaches Vivian and Ye-ye are patient and engage the kids really well. They also keep it easy for parents to choose on future skating lessons, be it skate camp, regular kids lessons or parent-child concurrent lessons. My daughter now asks to go practice her skate moves whenever the sun is out!",
    helpfulCount: 0,
    isFeatured: true
  },
  {
    id: "rev-02",
    platform: "google",
    name: "Huiyi Loh",
    avatar: "",
    badge: "5 reviews · 6 photos",
    timeAgo: "5 months ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "My 7yo son has zero experience from skating. He enjoys his 3day camp with Dreamskates. I’m amazed just after 1 day camp, he can alrdy move slightly on his skates.",
    helpfulCount: 0,
    isFeatured: true
  },
  {
    id: "rev-03",
    platform: "google",
    name: "Lim Jessica",
    avatar: "",
    badge: "Local Guide · 116 reviews",
    timeAgo: "a year ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "My kids managed to learn to skate for the 2 days beginners holiday camp. They are very excited and happy to learn a new sports. Thankful for the coaches patience and skillful teaching! Skates and gears are provided in the camp. Making it fuss free and stressless. Games were fun and kids made new friends.",
    helpfulCount: 2,
    isFeatured: true
  },
  {
    id: "rev-04",
    platform: "google",
    name: "Weina Teo",
    avatar: "",
    badge: "Local Guide · 111 reviews",
    timeAgo: "6 months ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "My 9yo and 7yo loved their recent June holiday camp with Dream Skates Academy, which they've just finished this June. The lessons were engaging, and they greatly enjoyed outdoor skating at Jurong Lake Gardens.",
    helpfulCount: 1,
    isFeatured: true
  },
  {
    id: "rev-05",
    platform: "google",
    name: "Wai Tuck",
    avatar: "",
    badge: "Local Guide · 64 reviews",
    timeAgo: "4 months ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "we just completed 8 sessions as a family with 0 experience and it was a great experience. the coaches are patient and very easy going. we are now able to skate with a bit more confidence!",
    helpfulCount: 1,
    isFeatured: true
  },
  {
    id: "rev-06",
    platform: "google",
    name: "Denise Ting",
    avatar: "",
    badge: "9 reviews · 3 photos",
    timeAgo: "6 months ago",
    rating: 5,
    location: "Jurong Lake Gardens",
    text: "Signed my kids up for roller skating class with dreamskates academy and they truly enjoy their lessons with Coach Leo. After each level there’s also a mini test and the kids get certificates for their hard work and achievement which makes them feel accomplished and recognised. Coaches are friendly, patient and fun.",
    helpfulCount: 0,
    isFeatured: true
  }
];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>(DEFAULT_REVIEWS);
  const [platformFilter, setPlatformFilter] = useState<"all" | "google" | "facebook">("all");

  // Load reviews from DB API
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setReviews(data);
          }
        }
      } catch (err) {
        console.warn("Using default reviews fallback:", err);
      }
    }
    fetchReviews();
  }, []);

  const googleReviews = reviews.filter((r) => r.platform === "google");
  const facebookReviews = reviews.filter((r) => r.platform === "facebook");

  const averageGoogleRating = googleReviews.length > 0
    ? (googleReviews.reduce((sum, r) => sum + (r.rating || 5), 0) / googleReviews.length).toFixed(1)
    : "5.0";

  const displayReviews = platformFilter === "all"
    ? reviews
    : reviews.filter((r) => r.platform === platformFilter);

  // Double list for seamless 100% infinite marquee loop
  const scrollingReviews = [...displayReviews, ...displayReviews];

  return (
    <section id="reviews" className="py-14 sm:py-20 bg-[#fafbfc] font-sans border-b border-slate-100 relative overflow-hidden">
      
      {/* Background Soft Ambient Tech Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none -z-0"
        style={{ 
          backgroundImage: 'radial-gradient(#2563eb 1.5px, transparent 1.5px)', 
          backgroundSize: '36px 36px' 
        }} 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10 mb-8 sm:mb-12">
        
        {/* =========================================================================
            SECTION HEADER & SOCIAL PROOF AGGREGATE SUMMARY
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Customer Reviews</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
            Trusted by Parents &amp; Skaters Across{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Singapore
            </span>
          </h2>

          {/* Aggregate Rating Cards: Google & Facebook */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            
            {/* Google Rating Pill */}
            <div className="flex items-center gap-3 bg-white px-4 sm:px-5 py-2.5 rounded-2xl border border-slate-200/90 shadow-2xs">
              <GoogleIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <div className="text-left">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-sm sm:text-base font-black text-slate-900">
                    {averageGoogleRating}
                  </span>
                  <div className="flex text-[#FBBC04]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#FBBC04]" />
                    ))}
                  </div>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 mt-0.5 block">
                  {googleReviews.length} Verified Google Reviews
                </span>
              </div>
            </div>

            {facebookReviews.length > 0 && (
              <div className="flex items-center gap-3 bg-white px-4 sm:px-5 py-2.5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <FacebookIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                <div className="text-left">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-sm sm:text-base font-black text-[#1877F2]">100%</span>
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700">Recommended</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 mt-0.5 block">
                    {facebookReviews.length}+ Facebook Recommendations
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Platform Filter Buttons */}
          {facebookReviews.length > 0 && (
            <div className="pt-3 flex items-center justify-center gap-2">
              <button
                onClick={() => setPlatformFilter("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  platformFilter === "all"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                All Reviews ({reviews.length})
              </button>
              <button
                onClick={() => setPlatformFilter("google")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  platformFilter === "google"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <GoogleIcon className="w-3.5 h-3.5" />
                <span>Google ({googleReviews.length})</span>
              </button>
              <button
                onClick={() => setPlatformFilter("facebook")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  platformFilter === "facebook"
                    ? "bg-[#1877F2] text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <FacebookIcon className="w-3.5 h-3.5" />
                <span>Facebook ({facebookReviews.length})</span>
              </button>
            </div>
          )}

        </div>

      </div>

      {/* =========================================================================
          SINGLE-LINE CONTINUOUS AUTO-SCROLLING MARQUEE
          ========================================================================= */}
      <div className="relative w-full overflow-hidden py-2">
        
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#fafbfc] to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#fafbfc] to-transparent z-20" />

        {/* Scrolling Track */}
        <div className="reviews-marquee flex gap-5 sm:gap-6 w-max hover:[animation-play-state:paused]">
          {scrollingReviews.map((review, idx) => (
            <div key={`${review.id}-${idx}`} className="w-[320px] sm:w-[360px] md:w-[380px] shrink-0">
              {review.platform === "google" ? (
                <GoogleReviewCard review={review} />
              ) : (
                <FacebookReviewCard review={review} />
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Pure CSS Animation for Smooth Infinite Marquee */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .reviews-marquee {
          animation: marqueeScroll 110s linear infinite;
        }
        .reviews-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

    </section>
  );
}

// ---------------------------------------------------------------------------
// GOOGLE REVIEW CARD COMPONENT (COMPACT MARQUEE FORMAT)
// ---------------------------------------------------------------------------
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function GoogleReviewCard({ review }: { review: Review }) {
  return (
    <div className="h-full bg-white rounded-2xl border border-slate-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group select-none">
      
      <div>
        {/* Top Header: User Profile + Google Logo */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-3">
            {review.avatar ? (
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-2xs"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-black text-xs flex items-center justify-center border border-blue-200 shadow-2xs shrink-0">
                {getInitials(review.name)}
              </div>
            )}
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                {review.name}
              </h4>
              <p className="text-[10px] font-medium text-slate-500 mt-0.5">
                {review.badge}
              </p>
            </div>
          </div>

          {/* Google Logo Mark */}
          <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
            <GoogleIcon className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Rating Stars + Timestamp */}
        <div className="flex items-center gap-2 mb-2.5">
          <div className="flex text-[#FBBC04]">
            {[...Array(review.rating || 5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#FBBC04]" />
            ))}
          </div>
          <span className="text-[10px] font-medium text-slate-400">
            {review.timeAgo}
          </span>
        </div>

        {/* Location Hub Pill */}
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider mb-2.5">
          <MapPin className="w-3 h-3 text-slate-500" />
          <span>{review.location}</span>
        </div>

        {/* Review Text */}
        <p className="text-xs text-slate-700 leading-relaxed font-normal line-clamp-4">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Footer: Helpful Count + Posted on Google */}
      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
        <div className="flex items-center gap-1.5 text-slate-600">
          <ThumbsUp className="w-3 h-3 text-blue-600" />
          <span className="font-semibold">Helpful ({review.helpfulCount || 0})</span>
        </div>

        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
          Posted on Google
        </span>
      </div>

    </div>
  );
}

// ---------------------------------------------------------------------------
// FACEBOOK REVIEW CARD COMPONENT (COMPACT MARQUEE FORMAT)
// ---------------------------------------------------------------------------
function FacebookReviewCard({ review }: { review: Review }) {
  return (
    <div className="h-full bg-white rounded-2xl border border-slate-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group select-none">
      
      <div>
        {/* Top Header: User Profile + Facebook Recommends + Facebook Logo */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-[#1877F2]/20 shadow-2xs"
              />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#1877F2] flex items-center justify-center text-white border border-white">
                <FacebookIcon className="w-2 h-2 fill-white" />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                {review.name}
              </h4>
              <div className="mt-0.5">
                <FacebookRecommendBadge />
              </div>
            </div>
          </div>

          {/* Facebook Logo Mark */}
          <div className="w-6 h-6 rounded-full bg-[#E7F3FF] flex items-center justify-center shrink-0">
            <FacebookIcon className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Timestamp */}
        <div className="text-[10px] font-medium text-slate-400 mb-2.5">
          {review.timeAgo}
        </div>

        {/* Location Hub Pill */}
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider mb-2.5">
          <MapPin className="w-3 h-3 text-slate-500" />
          <span>{review.location}</span>
        </div>

        {/* Review Text */}
        <p className="text-xs text-slate-700 leading-relaxed font-normal line-clamp-4">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Footer: Facebook Interaction Bar (Like, Comment, Reactions) */}
      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-3 text-slate-600 font-semibold">
          <span className="flex items-center gap-1 text-[#1877F2]">
            <ThumbsUp className="w-3 h-3" />
            <span>Liked</span>
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <MessageCircle className="w-3 h-3" />
            <span>Comment</span>
          </span>
        </div>

        <span className="text-[11px] font-bold text-slate-600">
          {review.reactions || "👍 ❤️ 12"}
        </span>
      </div>

    </div>
  );
}