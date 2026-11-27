"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Tv,
  Truck,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ChevronDown,
  Rocket,
  ShieldCheck,
  Wrench,
  Calendar,
  Layers,
  ArrowRight,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { SITE_CONFIG } from "@/constants/site";
import { NotifyModal } from "@/components/common/NotifyModal";

export function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  const getWhatsAppLink = (messageText: string) => {
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      messageText
    )}`;
  };

  const comboMessage =
    "Hello DPS Gaming Hub! I want to rent the PS5 + 43\" 4K Smart TV Combo (starting at ₹2,299/day). Please share availability, game options (including GTA 6) & delivery charges for my location.";

  return (
    <>
      <section className="relative flex flex-col items-center justify-center pt-8 sm:pt-14 pb-16 overflow-hidden bg-[#030712]">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="DPS Gaming Hub - 43 Inch Smart TV Rental, PS5 Rental (with GTA 6) & PS5 + TV Combo in Trivandrum"
            fill
            priority
            className="object-cover object-center opacity-25 scale-105 filter blur-[1px]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/95 via-[#030712]/85 to-[#030712]" />
          <div className="ambient-spotlight top-1/4 left-1/2 -translate-x-1/2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full text-center flex flex-col items-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <BadgeTag variant="glow" icon={<Rocket className="w-3.5 h-3.5 text-[#38BDF8]" />}>
              🔥 43&quot; TV RENTAL • PS5 RENTAL (GTA 6) • PS5 + TV COMBO • TRIVANDRUM
            </BadgeTag>
          </motion.div>

          {/* Main H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white max-w-5xl"
          >
            <span className="text-gradient-cyan">43&quot; Smart TV Rental</span>,{" "}
            <span className="text-gradient-blue">PS5 Rental (GTA 6)</span> &amp;{" "}
            <span className="text-white">Event Combo</span> in Trivandrum
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-sm sm:text-lg md:text-xl text-[#CBD5E1] max-w-3xl leading-relaxed font-normal px-2"
          >
            Rent a <strong className="text-white">43&quot; 4K Smart TV with Tripod Stand</strong> for weddings, corporate expos &amp; parties, a <strong className="text-white">PS5 Console (GTA 6 &amp; EA FC)</strong> for home gaming, or our <strong className="text-[#38BDF8]">PS5 + TV Combo Package</strong>. Doorstep delivery &amp; full setup across Thiruvananthapuram!
          </motion.p>

          {/* Quick Jump Category Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            <a
              href="#tv-only-rental"
              className="px-3.5 py-1.5 rounded-full bg-[#06B6D4]/15 border border-[#22D3EE]/40 text-xs font-bold text-[#22D3EE] hover:bg-[#06B6D4]/25 transition-all"
            >
              📺 1. TV-Only Rental (From ₹999/day)
            </a>
            <a
              href="#ps5-only-rental"
              className="px-3.5 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#38BDF8]/40 text-xs font-bold text-[#38BDF8] hover:bg-[#2563EB]/30 transition-all"
            >
              🎮 2. PS5 Console Rental (Starting at ₹949/day)
            </a>
            <a
              href="#combo-rental-package"
              className="px-3.5 py-1.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-bold text-purple-300 hover:bg-purple-500/30 transition-all"
            >
              🔥 3. PS5 + 43&quot; TV Combo (Starting at ₹2,299/day)
            </a>
          </motion.div>

          {/* Parent Company SEO Backlink Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-3 text-xs text-[#94A3B8] font-medium"
          >
            <span>Powered by </span>
            <a
              href="https://digitalproductsolutions.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3FC] hover:text-white font-semibold underline underline-offset-2 transition-colors"
            >
              Digital Product Solutions
            </a>
          </motion.div>

          {/* 3 SEPARATE RENTAL HIGHLIGHT CARDS: TV RENTAL | PS5 RENTAL | PS5 + TV COMBO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-7xl text-left"
          >
            {/* CARD 1: 43" SMART TV RENTAL (TV-ONLY FOR EVENTS, WEDDINGS, PARTIES & HOME) */}
            <div className="relative group rounded-3xl p-6 sm:p-7 bg-gradient-to-b from-[#0B132B]/90 via-[#070D1F]/90 to-[#030712] border border-[#06B6D4]/40 hover:border-[#22D3EE] transition-all duration-300 shadow-[0_0_45px_rgba(6,182,212,0.14)] flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-[#06B6D4]/20 text-[#22D3EE] border border-[#06B6D4]/30 shrink-0">
                      <Tv className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#22D3EE] block">
                        Option 01 • TV Only
                      </span>
                      <h2 className="text-xl font-bold text-white tracking-wide">
                        43&quot; Smart TV Rental
                      </h2>
                    </div>
                  </div>
                  <span className="bg-[#06B6D4]/20 border border-[#22D3EE]/40 px-2.5 py-1 rounded-full text-[11px] font-bold text-[#22D3EE] shrink-0">
                    📺 10+d: ₹999/d
                  </span>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-2xl bg-[#030712]/80 border border-[#1E293B] flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#22D3EE] font-bold block">
                      1-DAY EVENT RATE
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">
                      10+ Days Special: <strong className="text-white">₹999/day</strong>
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">₹1,499</span>
                    <span className="text-xs text-[#94A3B8]">/ day</span>
                  </div>
                </div>

                {/* TV-Only Features */}
                <ul className="space-y-2.5 my-5 text-xs sm:text-sm text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <Tv className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>
                      <strong>43&quot; 4K Smart TV + Tripod Stand</strong> included (No console required)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>
                      <strong>Multi-Day Savings:</strong> ₹1,299/d (2–4d) • ₹1,149/d (5–9d) • <strong>₹999/day (10+ Days)</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Wrench className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>
                      <strong>Best For:</strong> Weddings, Birthdays, Technopark Expos, Presentations &amp; Match Screenings
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>
                      <strong>Doorstep Delivery &amp; Setup</strong> (Extra delivery charge applies by location)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 mt-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link href="/book?type=tv" className="w-full">
                    <MagneticButton
                      variant="secondary"
                      size="sm"
                      className="w-full justify-center border-[#06B6D4]/50 text-[#22D3EE] py-2.5"
                    >
                      <Calendar className="w-4 h-4 text-[#22D3EE]" />
                      Book TV
                    </MagneticButton>
                  </Link>
                  <a
                    href={getWhatsAppLink(SITE_CONFIG.contact.whatsappTvMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <MagneticButton variant="whatsapp" size="sm" className="w-full justify-center py-2.5">
                      <MessageCircle className="w-4 h-4 text-white" />
                      WhatsApp
                    </MagneticButton>
                  </a>
                </div>
                <Link
                  href="/tv-rental"
                  className="block text-center text-xs font-semibold text-[#22D3EE] hover:underline pt-1"
                >
                  Explore TV-Only Details &amp; 25 Delivery Areas →
                </Link>
              </div>
            </div>

            {/* CARD 2: PS5 CONSOLE RENTAL (PS5-ONLY WITH GTA 6 & FREE GAMES) */}
            <div className="relative group rounded-3xl p-6 sm:p-7 bg-gradient-to-b from-[#0B132B]/90 via-[#070D1F]/90 to-[#030712] border border-[#2563EB]/50 hover:border-[#38BDF8] transition-all duration-300 shadow-[0_0_45px_rgba(37,99,235,0.18)] flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-[#2563EB]/20 text-[#38BDF8] border border-[#2563EB]/30 shrink-0">
                      <Gamepad2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#38BDF8] block">
                        Option 02 • Console Only
                      </span>
                      <h2 className="text-xl font-bold text-white tracking-wide">
                        PS5 Console Rental
                      </h2>
                    </div>
                  </div>
                  <span className="bg-[#2563EB]/20 border border-[#38BDF8]/40 px-2.5 py-1 rounded-full text-[11px] font-bold text-[#38BDF8] shrink-0">
                    🔥 GTA 6 Ready
                  </span>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-2xl bg-[#030712]/80 border border-[#1E293B] flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#38BDF8] font-bold block">
                      STARTING AT
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">
                      Limited free games • Premium extra
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">₹949</span>
                    <span className="text-xs text-[#94A3B8]">/ day</span>
                  </div>
                </div>

                {/* PS5-Only Features */}
                <ul className="space-y-2.5 my-5 text-xs sm:text-sm text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      <strong>Limited Free Games Included:</strong> EA FC / FIFA, eFootball, Tekken 8, GTA V &amp; It Takes Two
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      <strong>GTA 6 &amp; Premium Games:</strong> Add GTA 6, Spider-Man 2 or God of War (extra charge applies)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      <strong>DualSense Controller &amp; HDMI 2.1 Kit:</strong> Plug directly into your home TV
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      <strong>Doorstep Delivery</strong> across Trivandrum (Extra delivery charge applies by location)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 mt-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link href="/book?type=ps5" className="w-full">
                    <MagneticButton variant="primary" size="sm" className="w-full justify-center py-2.5">
                      <Calendar className="w-4 h-4 text-white" />
                      Book PS5
                    </MagneticButton>
                  </Link>
                  <a
                    href={getWhatsAppLink(SITE_CONFIG.contact.whatsappPs5Message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <MagneticButton variant="whatsapp" size="sm" className="w-full justify-center py-2.5">
                      <MessageCircle className="w-4 h-4 text-white" />
                      WhatsApp
                    </MagneticButton>
                  </a>
                </div>
                <Link
                  href="/gaming"
                  className="block text-center text-xs font-semibold text-[#38BDF8] hover:underline pt-1"
                >
                  View Free Included vs. Premium PS5 Games List →
                </Link>
              </div>
            </div>

            {/* CARD 3: PS5 + 43" SMART TV COMBO RENTAL (COMPLETE PORTABLE SUITE) */}
            <div className="relative group rounded-3xl p-6 sm:p-7 bg-gradient-to-b from-[#13112C]/95 via-[#0B1026]/95 to-[#030712] border border-purple-500/40 hover:border-purple-400 transition-all duration-300 shadow-[0_0_45px_rgba(168,85,247,0.15)] flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-300 block">
                        Option 03 • Full Combo
                      </span>
                      <h2 className="text-xl font-bold text-white tracking-wide">
                        PS5 + 43&quot; TV Combo
                      </h2>
                    </div>
                  </div>
                  <span className="bg-purple-500/20 border border-purple-400/40 px-2.5 py-1 rounded-full text-[11px] font-bold text-purple-300 shrink-0">
                    🎉 Event Favorite
                  </span>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-2xl bg-[#030712]/80 border border-[#1E293B] flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-purple-300 font-bold block">
                      STARTING AT
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">
                      Save ₹150+/day on combined setup
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">₹2,299</span>
                    <span className="text-xs text-[#94A3B8]">/ day</span>
                  </div>
                </div>

                {/* Combo Features */}
                <ul className="space-y-2.5 my-5 text-xs sm:text-sm text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Complete All-In-One Kit:</strong> PS5 Console + 43&quot; 4K Smart TV + Heavy-Duty Tripod Stand
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Games &amp; Controllers:</strong> DualSense controllers + Free games (GTA 6 add-on available)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Wrench className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Ideal For:</strong> Birthday Gaming Arenas, Wedding Kids Zones, House Parties &amp; Corporate Team Days
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>On-Site Setup &amp; Pickup</strong> (10+ days special combo rate &amp; location delivery applicable)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 mt-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link href="/book?type=combo" className="w-full">
                    <MagneticButton variant="primary" size="sm" className="w-full justify-center py-2.5">
                      <Calendar className="w-4 h-4 text-white" />
                      Book Combo
                    </MagneticButton>
                  </Link>
                  <a
                    href={getWhatsAppLink(comboMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <MagneticButton variant="whatsapp" size="sm" className="w-full justify-center py-2.5">
                      <MessageCircle className="w-4 h-4 text-white" />
                      WhatsApp
                    </MagneticButton>
                  </a>
                </div>
                <Link
                  href="/rentals"
                  className="block text-center text-xs font-semibold text-purple-300 hover:underline pt-1"
                >
                  Compare Combo vs. Individual Rental Plans →
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Lounge Visit Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#0B132B]/60 border border-[#1E293B] max-w-7xl w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-sm"
          >
            <div className="flex items-center gap-3 text-center sm:text-left flex-col sm:flex-row">
              <span className="text-2xl">🎮</span>
              <div>
                <span className="font-bold text-white block">
                  Want to calculate exact multi-day costs or book our 24/7 Korani Gaming Lounge (from ₹89/hr)?
                </span>
                <p className="text-xs text-[#94A3B8]">
                  Use our interactive booking calculator to customize TV-Only (₹999/day for 10+ days), PS5-Only (starting at ₹949/day), or PS5 + TV Combo.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-center">
              <Link href="/book" className="w-full sm:w-auto">
                <MagneticButton variant="primary" size="sm" className="w-full sm:w-auto justify-center">
                  <span>Open Booking Calculator</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-10 flex flex-col items-center gap-2 text-[11px] uppercase tracking-widest text-[#64748B]"
          >
            <span>Scroll for dedicated TV Rental, PS5 Rental &amp; Combo breakdowns</span>
            <ChevronDown className="w-4 h-4 text-[#38BDF8]" />
          </motion.div>
        </div>
      </section>

      <NotifyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
