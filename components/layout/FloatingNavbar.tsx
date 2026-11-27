"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Gamepad2,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Calendar,
  Phone,
} from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/constants/navigation";
import { SITE_CONFIG } from "@/constants/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FloatingNavbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreDropdownRef = useRef<HTMLDivElement>(null);

  const primaryItems = MAIN_NAV_ITEMS.filter((item) => item.priority !== "secondary");
  const secondaryItems = MAIN_NAV_ITEMS.filter((item) => item.priority === "secondary");

  const isSecondaryActive = secondaryItems.some((item) => pathname === item.href);

  // Close dropdown on click outside or route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-[#030712]/95 backdrop-blur-xl border-b border-white/10 py-2.5 px-3 sm:px-6 z-40 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 xl:gap-4">
        {/* 1. Brand Logo (never shrinks or overlaps) */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group py-1 rounded-xl transition-all duration-300 shrink-0"
        >
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-[#2563EB]/40 group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(37,99,235,0.3)] shrink-0">
            <Image
              src="/logo-circle.jpg"
              alt="DPS Gaming Hub Logo"
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-black tracking-tight text-white group-hover:text-[#38BDF8] transition-colors whitespace-nowrap">
              DPS <span className="text-[#38BDF8] font-bold">GAMING HUB</span>
            </span>
            <span className="text-[9px] sm:text-[10px] text-[#94A3B8] font-medium -mt-0.5 whitespace-nowrap">
              Korani • Trivandrum
            </span>
          </div>
        </Link>

        {/* 2. Desktop Navigation Links (Clean Pill Bar, No Wrapping or Overlap) */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#0B1220]/90 border border-white/10 px-2 py-1 rounded-full shadow-inner shrink-0">
          {primaryItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2.5 xl:px-3 py-1.5 text-[11px] xl:text-xs font-semibold transition-colors duration-200 rounded-full whitespace-nowrap inline-flex items-center gap-1 ${
                  isActive ? "text-white font-bold" : "text-[#CBD5E1] hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[8px] xl:text-[9px] leading-none font-extrabold uppercase bg-[#2563EB] text-white rounded-full shrink-0">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-[#2563EB]/30 rounded-full border border-[#38BDF8]/40 -z-10 shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* "More" Dropdown for Secondary Pages */}
          <div className="relative" ref={moreDropdownRef}>
            <button
              type="button"
              onClick={() => setMoreMenuOpen((prev) => !prev)}
              className={`relative px-2.5 xl:px-3 py-1.5 text-[11px] xl:text-xs font-semibold transition-colors duration-200 rounded-full whitespace-nowrap inline-flex items-center gap-1 cursor-pointer ${
                isSecondaryActive || moreMenuOpen
                  ? "text-white font-bold bg-[#2563EB]/25 border border-[#38BDF8]/40"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  moreMenuOpen ? "rotate-180 text-[#38BDF8]" : "text-[#94A3B8]"
                }`}
              />
            </button>

            <AnimatePresence>
              {moreMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#0B1220]/98 border border-white/15 backdrop-blur-2xl p-2 shadow-2xl z-50 space-y-1"
                >
                  {secondaryItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          active
                            ? "bg-[#2563EB]/25 text-white border border-[#38BDF8]/30"
                            : "text-[#CBD5E1] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
                      </Link>
                    );
                  })}
                  <div className="pt-1 mt-1 border-t border-white/10">
                    <a
                      href="https://digitalproductsolutions.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-medium text-[#7DD3FC] hover:bg-white/5"
                    >
                      <span>DPS Parent Studio</span>
                      <ExternalLink className="w-3 h-3 text-[#38BDF8]" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://digitalproductsolutions.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden 2xl:flex text-[11px] text-[#94A3B8] hover:text-[#7DD3FC] transition-colors font-medium items-center gap-1 whitespace-nowrap"
            title="Digital Product Solutions Parent Website"
          >
            <span>DPS Parent</span>
            <ExternalLink className="w-3 h-3 text-[#38BDF8]" />
          </a>

          <Link href="/book" className="hidden sm:block shrink-0">
            <MagneticButton variant="primary" size="sm" className="whitespace-nowrap px-3.5 py-2">
              <Gamepad2 className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
              <span>Rent PS5 &amp; TV</span>
            </MagneticButton>
          </Link>

          {/* Quick Book Pill on Extra-Small Mobile */}
          <Link
            href="/book"
            className="sm:hidden px-3 py-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-[11px] font-bold border border-[#38BDF8]/30 whitespace-nowrap"
          >
            Book
          </Link>

          {/* Mobile / Tablet Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-[#0B1220] border border-white/15 text-white hover:border-[#38BDF8]/50 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 4. Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#070D19]/98 backdrop-blur-2xl border-b border-white/15 px-4 py-5 shadow-2xl z-50 max-h-[calc(100vh-76px)] overflow-y-auto"
          >
            <div className="max-w-lg mx-auto space-y-4">
              {/* Primary Links Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {MAIN_NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#2563EB]/25 text-white border border-[#38BDF8]/40"
                          : "text-[#CBD5E1] hover:bg-white/5 hover:text-white border border-transparent"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span className="px-2 py-0.5 text-[10px] bg-[#2563EB] text-white font-bold rounded-full">
                          {item.badge}
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#64748B]" />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                    <MagneticButton variant="primary" size="md" className="w-full justify-center">
                      <Calendar className="w-4 h-4" />
                      <span>Book PS5 / 43&quot; TV</span>
                    </MagneticButton>
                  </Link>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#0B1220] border border-white/15 text-xs font-bold text-white hover:border-[#38BDF8]/50"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    <span>Call {SITE_CONFIG.contact.phone}</span>
                  </a>
                </div>
                <a
                  href="https://digitalproductsolutions.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs text-[#7DD3FC] hover:underline pt-1"
                >
                  Visit Digital Product Solutions (Parent Company) →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
