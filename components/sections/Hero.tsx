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
  Zap,
  Wrench,
  Calendar,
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

  return (
    <>
      <section className="relative flex flex-col items-center justify-center pt-10 sm:pt-16 pb-16 overflow-hidden bg-[#030712]">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="DPS Gaming Hub PS5 (with GTA 6) & 43 Inch Smart TV Rentals Trivandrum"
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
              🔥 GTA 6 PS5 &amp; 43&quot; TV RENTALS • ATTINGAL • KAZHAKKOOTTAM • VARKALA • TRIVANDRUM
            </BadgeTag>
          </motion.div>

          {/* Main H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] text-white max-w-5xl"
          >
            Rent <span className="text-gradient-blue">PS5 Console (GTA 6)</span> &amp;{" "}
            <span className="text-gradient-cyan">43&quot; Smart TV</span> in Trivandrum
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-sm sm:text-lg md:text-xl text-[#CBD5E1] max-w-3xl leading-relaxed font-normal px-2"
          >
            Play next-gen games including <strong className="text-white">GTA 6, EA FC &amp; Tekken 8</strong> at home or upgrade your events in Trivandrum. Doorstep delivery, full tripod setup &amp; 24/7 support.
          </motion.p>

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

          {/* RENTAL HIGHLIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-5xl text-left"
          >
            {/* CARD 1: PS5 CONSOLE RENTAL */}
            <div className="relative group rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#0B132B]/90 via-[#070D1F]/90 to-[#030712] border border-[#2563EB]/40 hover:border-[#38BDF8] transition-all duration-300 shadow-[0_0_50px_rgba(37,99,235,0.15)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#2563EB]/20 text-[#38BDF8] border border-[#2563EB]/30">
                      <Gamepad2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">PS5 Console Rental</h2>
                      <p className="text-xs text-[#94A3B8] font-mono uppercase tracking-wider">GTA 6 &amp; Top Titles Ready</p>
                    </div>
                  </div>
                  <div className="bg-[#2563EB]/20 border border-[#38BDF8]/40 px-3 py-1 rounded-full text-xs font-semibold text-[#38BDF8] shrink-0">
                    🔥 GTA 6 Available
                  </div>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-2xl bg-[#030712]/80 border border-[#1E293B] flex items-baseline justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#38BDF8] font-bold block">STARTING AT</span>
                    <span className="text-[11px] text-[#94A3B8]">With limited free games • Premium extra</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">₹949</span>
                    <span className="text-xs text-[#94A3B8]">/ day</span>
                  </div>
                </div>

                {/* Poster Features */}
                <ul className="space-y-2.5 my-6 text-sm text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span><strong>Limited Free Games Included</strong> (EA FC, eFootball, Tekken 8, GTA V)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span><strong>GTA 6 &amp; Premium Games:</strong> Available with small extra charge accordingly</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span><strong>Doorstep Delivery</strong> across Trivandrum (Delivery charge applies by location)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span><strong>DualSense Controller &amp; HDMI Kit</strong> (100% Sanitized &amp; Tested)</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                <Link href="/book?type=ps5" className="w-full">
                  <MagneticButton variant="primary" size="md" className="w-full justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                    Book Online
                  </MagneticButton>
                </Link>
                <a
                  href={getWhatsAppLink(SITE_CONFIG.contact.whatsappPs5Message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <MagneticButton variant="whatsapp" size="md" className="w-full justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                    WhatsApp
                  </MagneticButton>
                </a>
              </div>
            </div>

            {/* CARD 2: 43" SMART TV RENTAL */}
            <div className="relative group rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#0B132B]/90 via-[#070D1F]/90 to-[#030712] border border-[#06B6D4]/40 hover:border-[#22D3EE] transition-all duration-300 shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#06B6D4]/20 text-[#22D3EE] border border-[#06B6D4]/30">
                      <Tv className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">43&quot; Smart TV Rental</h2>
                      <p className="text-xs text-[#94A3B8] font-mono uppercase tracking-wider">Events • Parties • Home</p>
                    </div>
                  </div>
                  <div className="bg-[#06B6D4]/20 border border-[#22D3EE]/40 px-3 py-1 rounded-full text-xs font-semibold text-[#22D3EE] shrink-0">
                    📺 ₹999/day (10+ Days)
                  </div>
                </div>

                {/* Price Display */}
                <div className="my-4 p-4 rounded-2xl bg-[#030712]/80 border border-[#1E293B] flex items-baseline justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#94A3B8] font-semibold block">1-DAY EVENT</span>
                    <span className="text-[11px] text-[#22D3EE] font-semibold">10+ Days: ₹999/day</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">₹1,499</span>
                    <span className="text-xs text-[#94A3B8]">/ day</span>
                  </div>
                </div>

                {/* Poster Features */}
                <ul className="space-y-2.5 my-6 text-sm text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <Tv className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span><strong>43&quot; 4K Smart TV + Tripod Stand</strong> Included</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span><strong>10+ Days Special Rate:</strong> Just <strong>₹999/day</strong> for 10+ days</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span><strong>Doorstep Delivery &amp; Pickup</strong> (Delivery charge applies by location)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Wrench className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span><strong>Full On-Site Setup</strong> for Weddings, Birthdays &amp; Expos</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                <Link href="/book?type=tv" className="w-full">
                  <MagneticButton variant="secondary" size="md" className="w-full justify-center border-[#06B6D4]/50 text-[#22D3EE]">
                    <Calendar className="w-4 h-4 text-[#22D3EE]" />
                    Book Online
                  </MagneticButton>
                </Link>
                <a
                  href={getWhatsAppLink(SITE_CONFIG.contact.whatsappTvMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <MagneticButton variant="whatsapp" size="md" className="w-full justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                    WhatsApp
                  </MagneticButton>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Lounge Visit Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#0B132B]/60 border border-[#1E293B] max-w-5xl w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-sm"
          >
            <div className="flex items-center gap-3 text-center sm:text-left flex-col sm:flex-row">
              <span className="text-2xl">🎮</span>
              <div>
                <span className="font-bold text-white block">Want to book a PS5 + TV Combo or visit our Korani Lounge?</span>
                <p className="text-xs text-[#94A3B8]">
                  Use our interactive booking calculator to see exact multi-day rates, GTA 6 add-ons &amp; location delivery.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-center">
              <Link href="/book" className="w-full sm:w-auto">
                <MagneticButton variant="primary" size="sm" className="w-full sm:w-auto justify-center">
                  Open Booking Calculator →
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
            <span>Scroll for pricing, games &amp; delivery locations</span>
            <ChevronDown className="w-4 h-4 text-[#38BDF8]" />
          </motion.div>
        </div>
      </section>

      <NotifyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
