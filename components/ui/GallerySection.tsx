"use client";
import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
}

// 24 verified images from 1.webp to 24.webp
const galleryImages: GalleryImage[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  src: `/${i + 1}.webp`,
}));

const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const openLightbox = (image: GalleryImage) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction: 'next' | 'prev', e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    let newIndex = direction === 'next' 
      ? (currentIndex + 1) % galleryImages.length 
      : (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <section className="py-20 bg-white font-sans overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* --- Minimal Header --- */}
        <div className="text-center mb-14 sm:mb-16">
          <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs mb-3 block">Snapshot of Excellence</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tighter">
            Our <span className="text-blue-600">Gallery</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* --- Uniform Grid for 24 Images (4 Per Row on Desktop) --- */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((image) => (
            <div 
              key={image.id}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-100 border border-slate-100 transition-all duration-500 hover:shadow-xl hover:shadow-blue-200/30 hover:-translate-y-1"
              onClick={() => openLightbox(image)}
            >
              <img 
                src={image.src} 
                alt={`DreamSkates Academy Photo ${image.id}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Minimal Hover Overlay */}
              <div className="absolute inset-0 bg-blue-600/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="bg-white/30 backdrop-blur-md p-3 rounded-full text-white scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg">
                    <Maximize2 size={20} />
                 </div>
              </div>

              {/* Number Badge Pill on corner */}
              <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                #{image.id}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Lightbox Modal --- */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 transition-all duration-300"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-all bg-white/10 hover:bg-white/20 p-3 rounded-2xl cursor-pointer"
          >
            <X size={28} />
          </button>

          {/* Navigation */}
          <button 
            className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all bg-white/5 hover:bg-white/15 p-3 rounded-full cursor-pointer"
            onClick={(e) => navigateImage('prev', e)}
          >
            <ChevronLeft size={36} strokeWidth={2} />
          </button>

          <button 
            className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all bg-white/5 hover:bg-white/15 p-3 rounded-full cursor-pointer"
            onClick={(e) => navigateImage('next', e)}
          >
             <ChevronRight size={36} strokeWidth={2} />
          </button>

          {/* Large Image View */}
          <div 
            className="relative max-w-5xl w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedImage.src} 
              alt={`DreamSkates Academy Photo ${selectedImage.id}`}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            
            {/* Status Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 font-bold uppercase tracking-widest text-[11px] bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
              {selectedImage.id} <span className="text-blue-400 mx-1">/</span> 24
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;