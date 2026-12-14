"use client";

import React from "react";

// Updated Dream Gallery photos (current Jurong Lake Gardens indoor/outdoor facility & events)
const galleryImages = [
  "/gallery/gallery-4.jpg",
  "/gallery/gallery-2.jpg",
  "/gallery/gallery-7.jpg",
  "/gallery/gallery-5.jpg",
  "/indoor-rink.jpg",
  "/gallery/gallery-3.jpg",
  "/gallery/gallery-6.jpg",
  "/indoor-students.jpg",
  "/gallery/gallery-8.jpg",
  "/why-choose-family.jpg",
  "/gallery/gallery-1.jpg",
  "/shop-front.jpg",
  "/pricing-cover.jpg",
  "/srsc-speed-slalom-photo.jpeg",
];

export default function ChampionsGallery() {
  // Duplicate array for seamless infinite marquee loop
  const marqueeImages = [...galleryImages, ...galleryImages];

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden font-sans border-b border-slate-100">
      <div className="container mx-auto px-4 mb-10 md:mb-14 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tighter">
          Dream <span className="text-blue-600">Gallery</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* --- Scrolling Container --- */}
      <div className="relative flex overflow-hidden group py-2">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-20" />

        {/* First Marquee Track */}
        <div className="flex animate-marquee whitespace-nowrap">
          {marqueeImages.map((src, index) => (
            <div
              key={`marq1-${index}`}
              className="mx-2 sm:mx-3 w-[260px] sm:w-[320px] md:w-[380px] aspect-[4/3] shrink-0 overflow-hidden rounded-2xl md:rounded-3xl border border-slate-100 bg-slate-50 shadow-sm"
            >
              <img
                src={src}
                alt={`DreamSkates Gallery ${(index % galleryImages.length) + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Second Marquee Track (Duplicate for Seamless Loop) */}
        <div className="absolute top-2 flex animate-marquee2 whitespace-nowrap">
          {marqueeImages.map((src, index) => (
            <div
              key={`marq2-${index}`}
              className="mx-2 sm:mx-3 w-[260px] sm:w-[320px] md:w-[380px] aspect-[4/3] shrink-0 overflow-hidden rounded-2xl md:rounded-3xl border border-slate-100 bg-slate-50 shadow-sm"
            >
              <img
                src={src}
                alt={`DreamSkates Gallery Duplicate ${(index % galleryImages.length) + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* --- CSS for the Marquee Effect --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 60s linear infinite;
        }
        .group:hover .animate-marquee,
        .group:hover .animate-marquee2 {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
}