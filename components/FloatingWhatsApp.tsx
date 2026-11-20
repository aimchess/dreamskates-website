"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  // Do not show on Admin Control Center
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <a
      href="https://wa.me/6588549745"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[999] flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-full font-black text-xs sm:text-sm shadow-2xl shadow-black/50 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-4 h-4 fill-white" />
      <span>Chat on WhatsApp</span>
      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
    </a>
  );
}
