"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, Languages } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Schemes", href: "/schemes" },
  { name: "Services", href: "/services" },
  { name: "Check Eligibility", href: "/check-eligibility", badge: "AI" },
  { name: "About", href: "/about" },
];

// Unique Ashoka-chakra-inspired SVG logo mark
function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {/* Outer circle */}
      <circle cx="17" cy="17" r="16" fill="url(#lg1)" />
      {/* Inner ring */}
      <circle cx="17" cy="17" r="10" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
      {/* Hub */}
      <circle cx="17" cy="17" r="2.5" fill="white" />
      {/* 8 spokes (chakra-inspired) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = 17 + 3 * Math.cos(angle);
        const y1 = 17 + 3 * Math.sin(angle);
        const x2 = 17 + 9.5 * Math.cos(angle);
        const y2 = 17 + 9.5 * Math.sin(angle);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
        );
      })}
    </svg>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    // Initial check
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Force smooth scroll to top on route change to fix Next.js interrupted scroll bug
  useEffect(() => {
    // Ensure the header resets immediately
    setScrolled(false);
    // Give Next.js a tiny delay to finish its own router jump, then enforce smooth scroll to absolute 0
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
    return () => clearTimeout(timeout);
  }, [pathname]);

  const handleClose = () => setIsOpen(false);

  const isHindiRoute = pathname === "/hi" || pathname.startsWith("/hi/");
  const isHomeRoute = pathname === "/" || pathname === "/hi";
  const isDetailBilingualRoute = /^(\/hi)?\/(schemes|services)\/[^/]+$/.test(pathname);
  const langToggleHref = isHomeRoute
    ? isHindiRoute
      ? "/"
      : "/hi"
    : isDetailBilingualRoute
      ? isHindiRoute
        ? pathname.replace(/^\/hi/, "")
        : `/hi${pathname}`
      : null;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "pt-3 px-3 sm:pt-4 sm:px-4" : "pt-0 px-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-in-out relative flex flex-col ${
          scrolled
            ? "max-w-5xl bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border-[1.5px] border-slate-300 rounded-[2rem]"
            : "w-full bg-white/30 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${!scrolled && "max-w-7xl"}`}>
          <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"}`}>
            
            {/* LOGO */}
            <Link href="/" onClick={handleClose} className="flex items-center gap-2.5 group cursor-pointer">
              <div className={`transition-all duration-500 ${scrolled ? "scale-90" : "scale-100"} group-hover:rotate-12 group-hover:scale-105`}>
                <LogoMark />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-black tracking-tight transition-all duration-300 ${scrolled ? "text-base sm:text-lg" : "text-lg sm:text-xl"} text-slate-900`}>
                  JanSeva<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Help</span>
                </span>
                <span className={`text-[9px] font-semibold text-slate-400 tracking-widest uppercase transition-all duration-300 ${scrolled ? "opacity-0 -mt-1 h-0 overflow-hidden" : "opacity-100"}`}>
                  सरकारी सेवाएं · सरल भाषा में
                </span>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`cursor-pointer relative px-4 py-2 text-sm font-bold rounded-full transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? "text-indigo-700 bg-indigo-50 shadow-sm shadow-indigo-100"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                    {item.badge && (
                      <span className="flex items-center gap-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                        <Sparkles className="h-2 w-2" />{item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
              {langToggleHref && (
                <Link
                  href={langToggleHref}
                  className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border border-indigo-200 bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100 transition-colors"
                >
                  <Languages className="h-3.5 w-3.5" />
                  {isHindiRoute ? "English" : "हिंदी"}
                </Link>
              )}
            </nav>

            {/* MOBILE CONTROLS */}
            <div className="md:hidden flex items-center gap-2">
              {langToggleHref && (
                <Link
                  href={langToggleHref}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-indigo-200 bg-indigo-50 text-indigo-700"
                  aria-label={isHindiRoute ? "Switch to English" : "Switch to Hindi"}
                >
                  <Languages className="h-3.5 w-3.5" />
                  <span>{isHindiRoute ? "EN" : "हिं"}</span>
                </Link>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer text-slate-700 p-2 rounded-xl hover:bg-slate-100 transition-colors"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <div className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}>
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-4 flex flex-col gap-1 bg-white rounded-b-[2rem]">
            <div className="border-t border-slate-100 pt-2 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={handleClose}
                    className={`cursor-pointer flex items-center justify-between p-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="flex items-center gap-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm">
                        <Sparkles className="h-2 w-2" />{item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
              {langToggleHref && (
                <Link
                  href={langToggleHref}
                  onClick={handleClose}
                  className="cursor-pointer flex items-center justify-between p-3.5 rounded-2xl font-bold text-sm bg-indigo-50 text-indigo-700 mt-1"
                >
                  <span className="flex items-center gap-2">
                    <Languages className="h-4 w-4" />
                    {isHindiRoute ? "Switch to English" : "हिंदी में पढ़ें"}
                  </span>
                  <span className="text-xs font-black uppercase">
                    {isHindiRoute ? "EN" : "HI"}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}