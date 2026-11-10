"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Instagram, Phone, ChevronDown, ShoppingBag } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import { useCart } from "@/context/CartContext";

interface NavItem {
  name: string;
  href?: string;
  subItems?: { name: string; href: string; isHot?: boolean }[];
}

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  
  const { openDemoModal } = useDemoModal();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { 
      name: "Programs", 
      href: "/programs",
      subItems: [
        { name: "All Programs & Videos", href: "/programs" },
        { name: "Level 1 Foundation", href: "/programs/level-1" },
        { name: "Level 2 Agility & Speed", href: "/programs/level-2" },
      ] 
    },
    { name: "Pricing", href: "/pricing" },
    { name: "Instructors", href: "/instructors" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blogs", href: "/blogs" },
    { name: "Shop", href: "/shop" },
    { name: "Quick Pay", href: "/quick-pay" },
    { name: "Contact", href: "/contact" },
  ];

  // Do not render website navigation header on Admin Control Center
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "pt-2 sm:pt-3 lg:pt-3.5 px-3 sm:px-5 lg:px-6" : "pt-0 px-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
            scrolled
              ? "max-w-[84rem] 2xl:max-w-[90rem] w-full p-[1.5px] sm:p-[2px] rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 via-indigo-500 to-pink-500 animate-gradient-shift shadow-[0_12px_36px_-6px_rgba(37,99,235,0.28),0_4px_16px_rgba(56,189,248,0.2)]"
              : "max-w-8xl w-full p-0 bg-transparent"
          }`}
        >
          <div
            className={`w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled
                ? "rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl px-4 sm:px-6 lg:px-7 py-2 sm:py-2.5"
                : "px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 bg-transparent"
            }`}
          >
            <div className="flex items-center justify-between">
              
              {/* --- RESPONSIVE LOGO SECTION --- */}
              <a href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
                <img
                  src="/dreamskates-neon-logo.jpg"
                  alt="DreamSkates Academy Singapore"
                  className={`object-cover transition-all duration-300 drop-shadow-md rounded-full bg-black border border-cyan-400/40 ${
                    scrolled
                      ? "w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11"
                      : "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14"
                  }`}
                />
                <div className="flex flex-col whitespace-nowrap">
                  <span
                    className={`font-black tracking-tighter uppercase italic leading-none transition-all duration-300 text-slate-900 dark:text-white ${
                      scrolled
                        ? "text-xs sm:text-base lg:text-lg"
                        : "text-sm sm:text-lg lg:text-xl"
                    }`}
                  >
                    DREAMSKATES
                  </span>
                  <span
                    className={`font-bold tracking-widest uppercase italic opacity-95 leading-tight transition-all duration-300 text-blue-600 ${
                      scrolled
                        ? "text-[9px] sm:text-[10px]"
                        : "text-[10px] sm:text-xs"
                    }`}
                  >
                    Academy • Singapore
                  </span>
                </div>
              </a>

              {/* --- Center Internal Navigation Capsule (Desktop) --- */}
              <div className="hidden lg:flex p-[1.5px] rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 via-indigo-500 to-pink-500 animate-gradient-shift shadow-sm shadow-blue-500/15">
                <nav className="flex items-center gap-0.5 xl:gap-1 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-2 py-1.5 rounded-full">
                  {navItems.map((item) => {
                    const isItemActive = item.href 
                      ? pathname === item.href ||
                        (item.href === "/instructors" && (pathname === "/instructors" || pathname === "/coaches")) ||
                        (item.href === "/bookings" && (pathname === "/bookings" || pathname === "/bookdemo"))
                      : item.subItems?.some(sub => pathname === sub.href || (sub.href && pathname.startsWith(sub.href)) || pathname === "/programs");

                    return (
                      <div key={item.name} className="relative group">
                        {item.subItems ? (
                          <a
                            href={item.href || "/programs"}
                            className={`flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 text-[11px] xl:text-[12.5px] font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer ${
                              isItemActive
                                ? "text-blue-600 bg-blue-50 font-black shadow-xs"
                                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100/80"
                            }`}
                          >
                            {item.name}
                            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                          </a>
                        ) : (
                          <a
                            href={item.href}
                            className={`block px-2.5 xl:px-3.5 py-1.5 text-[11px] xl:text-[12.5px] font-bold uppercase tracking-wider rounded-full transition-all duration-200 ${
                              isItemActive
                                ? "text-blue-600 bg-blue-50 font-black shadow-xs"
                                : "text-slate-600 hover:text-blue-600 hover:bg-slate-100/80"
                            }`}
                          >
                            {item.name}
                          </a>
                        )}

                        {/* Dropdown Menu */}
                        {item.subItems && (
                          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                            <div className="p-[1px] rounded-2xl bg-gradient-to-b from-blue-500/40 via-cyan-400/30 to-pink-500/30 shadow-2xl">
                              <div className="bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl rounded-2xl p-2 ring-1 ring-slate-900/5">
                                {item.subItems.map((sub) => {
                                  const isSubActive = pathname === sub.href;
                                  return (
                                    <a
                                      key={sub.name}
                                      href={sub.href}
                                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors ${
                                        isSubActive
                                          ? "bg-blue-50 text-blue-600 font-black"
                                          : "text-slate-600 hover:bg-blue-50/70 hover:text-blue-600"
                                      }`}
                                    >
                                      <span className="flex items-center gap-2">
                                        {sub.name}
                                        {sub.isHot && (
                                          <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-amber-100 text-amber-700 rounded-md uppercase tracking-wider">
                                            Hot
                                          </span>
                                        )}
                                      </span>
                                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>

              {/* --- Right Actions --- */}
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {/* Cart Trigger Button */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  aria-label="View Shopping Cart"
                  className={`relative p-2 sm:p-2.5 rounded-full transition-all duration-300 active:scale-95 cursor-pointer ${
                    scrolled
                      ? "bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-600 border border-slate-200/80"
                      : "bg-white/90 hover:bg-white text-slate-800 hover:text-blue-600 border border-slate-200/80 shadow-xs"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-600 text-white text-[9px] sm:text-[10px] font-black flex items-center justify-center shadow-md animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={openDemoModal}
                  className="hidden sm:flex items-center gap-2 font-extrabold uppercase text-[10px] lg:text-[11px] tracking-wider transition-all duration-300 rounded-full px-4 lg:px-5 py-2 lg:py-2.5 active:scale-95 cursor-pointer bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-500/25 border border-transparent"
                >
                  <span>Bookings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Toggle navigation menu"
                  className={`lg:hidden p-[1.5px] rounded-full transition-all duration-300 ${
                    scrolled
                      ? "bg-gradient-to-r from-blue-600 via-cyan-400 to-pink-500 shadow-sm"
                      : "bg-slate-200/80"
                  }`}
                >
                  <span className="flex items-center justify-center p-2 sm:p-2.5 rounded-full bg-white text-slate-800 hover:bg-slate-50 transition-all">
                    {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- Mobile Menu Overlay --- */}
      <div
        className={`fixed inset-0 bg-white/98 backdrop-blur-2xl z-[150] transition-all duration-300 ease-in-out lg:hidden flex flex-col pointer-events-auto ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        style={{ height: '100dvh' }}
      >
        {/* Top bar inside mobile overlay */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2.5">
            <img
              src="/dreamskates-neon-logo.jpg"
              alt="DreamSkates Academy Singapore"
              className="w-10 h-10 object-cover drop-shadow-md rounded-full bg-black border border-cyan-400/40"
            />
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-black tracking-tighter text-base text-slate-900 uppercase italic leading-none">
                DREAMSKATES
              </span>
              <span className="font-bold text-[10px] tracking-widest text-blue-600 uppercase italic opacity-95 leading-tight">
                Academy • Singapore
              </span>
            </div>
          </a>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="p-2.5 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 transition-all border border-slate-200/80"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Navigation List */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between">
          <div className="flex flex-col space-y-1">
            {navItems.map((item, idx) => (
              <div key={item.name} className="border-b border-slate-100/80">
                {item.subItems ? (
                  <>
                    <button 
                      onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                      className="flex items-center justify-between w-full py-3.5 text-lg sm:text-xl font-black uppercase italic tracking-tight text-slate-800"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isMobileDropdownOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${isMobileDropdownOpen ? 'max-h-64 pb-3' : 'max-h-0'}`}>
                      {item.subItems.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <a
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center justify-between py-2.5 pl-4 text-sm sm:text-base font-bold uppercase italic rounded-lg transition-colors ${
                              isSubActive ? "text-blue-600 bg-blue-50/60" : "text-slate-500 hover:text-blue-600"
                            }`}
                          >
                            <span>{sub.name}</span>
                            {sub.isHot && (
                              <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-100 text-amber-700 rounded-md uppercase tracking-wider not-italic">
                                Hot
                              </span>
                            )}
                          </a>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  (() => {
                    const isItemActive = pathname === item.href ||
                      (item.href === "/instructors" && (pathname === "/instructors" || pathname === "/coaches")) ||
                      (item.href === "/bookings" && (pathname === "/bookings" || pathname === "/bookdemo"));

                    return (
                      <a
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`group flex items-center justify-between py-3.5 transition-all duration-300 transform ${
                          isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                        }`}
                        style={{ transitionDelay: `${idx * 40}ms` }}
                      >
                        <span className={`text-lg sm:text-xl font-black uppercase italic tracking-tight transition-colors ${
                          isItemActive ? "text-blue-600" : "text-slate-800 group-hover:text-blue-600"
                        }`}>
                          {item.name}
                        </span>
                        <ArrowRight className={`w-4 h-4 transition-all ${
                          isItemActive ? "text-blue-600 translate-x-1" : "text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1.5"
                        }`} />
                      </a>
                    );
                  })()
                )}
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="pt-6 pb-2 space-y-5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openDemoModal();
              }}
              className="flex items-center justify-center gap-2 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black uppercase tracking-wider italic shadow-xl shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Bookings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <div className="flex justify-center items-center gap-6 text-slate-400 pt-1">
              <a 
                href="https://www.instagram.com/dreamskatesacademy" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/6588549745" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;