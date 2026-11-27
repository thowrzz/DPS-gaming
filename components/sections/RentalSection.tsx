"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Truck,
  Wrench,
  CheckCircle2,
  Calendar,
  Sparkles,
  PartyPopper,
  Building2,
  Tv,
  Gamepad2,
  MessageCircle,
  MapPin,
  Layers,
  ArrowRight,
  Info,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { GlassCard } from "@/components/ui/GlassCard";
import { SITE_CONFIG } from "@/constants/site";
import { TV_RENTAL_TIERS } from "@/constants/pricing";
import { GAMES_LIBRARY } from "@/constants/games";

export function RentalSection() {
  const getWhatsAppLink = (messageText: string) => {
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      messageText
    )}`;
  };

  const freeGames = GAMES_LIBRARY.filter((g) => g.pricingTier === "Free Included");
  const premiumGames = GAMES_LIBRARY.filter((g) => g.pricingTier === "Premium Add-On");

  const deliveryPlaces: { label: string; href?: string }[] = [
    { label: "Attingal (⚡ Express Hub)", href: "/tv-rental/attingal" },
    { label: "Alamcode & Attingal Bypass", href: "/tv-rental/alamcode" },
    { label: "Mangalapuram (5-Min Delivery)", href: "/tv-rental/mangalapuram" },
    { label: "Thonnakkal & Technocity", href: "/tv-rental/thonnakkal" },
    { label: "Pallippuram & CRPF Camp", href: "/tv-rental/pallippuram" },
    { label: "Murukkumpuzha", href: "/tv-rental/murukkumpuzha" },
    { label: "Kaniyapuram & NH66", href: "/tv-rental/kaniyapuram" },
    { label: "Kazhakkoottam & Technopark", href: "/tv-rental/kazhakkoottam" },
    { label: "Kariavattom & Greenfield", href: "/tv-rental/kariavattom" },
    { label: "Sreekaryam & CET", href: "/tv-rental/sreekaryam" },
    { label: "Ulloor & Medical College", href: "/tv-rental/ulloor" },
    { label: "Pothencode & Santhigiri", href: "/tv-rental/pothencode" },
    { label: "Nedumangad Town & Valikode", href: "/tv-rental/nedumangad" },
    { label: "Vembayam & MC Road", href: "/tv-rental/vembayam" },
    { label: "Chirayinkeezhu & Sharkara", href: "/tv-rental/chirayinkeezhu" },
    { label: "Kadakkavoor & Anjengo", href: "/tv-rental/kadakkavoor" },
    { label: "Varkala & Varkala Cliff", href: "/tv-rental/varkala" },
    { label: "Kilimanoor & Palace Junction", href: "/tv-rental/kilimanoor" },
    { label: "Vamanapuram", href: "/tv-rental/vamanapuram" },
    { label: "Kallara & Pangode", href: "/tv-rental/kallara" },
    { label: "Kallambalam", href: "/tv-rental/kallambalam" },
    { label: "Navaikulam & 28th Mile", href: "/tv-rental/navaikulam" },
    { label: "Parippally & Medical College", href: "/tv-rental/parippally" },
    { label: "Thiruvallam & NH66 Bypass", href: "/tv-rental/thiruvallam" },
    { label: "Thirumala & East TVM", href: "/tv-rental/thirumala" },
    { label: "Venjaramoodu", href: "/location/gaming-lounge-venjaramoodu" },
    { label: "Kattakada & Malayinkeezhu", href: "/location/gaming-lounge-kattakada" },
    { label: "Technocity & Korani Hub", href: "/location/gaming-lounge-technopark" },
    { label: "Trivandrum City & Kowdiar", href: "/location/gaming-lounge-trivandrum" },
  ];

  return (
    <section
      id="rentals-section"
      className="py-20 sm:py-24 bg-[#030712] relative overflow-hidden border-t border-[#1E293B]"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#06B6D4]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#2563EB]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-24">
        {/* Section Intro */}
        <div className="text-center max-w-3xl mx-auto">
          <BadgeTag variant="blue" icon={<Truck className="w-3.5 h-3.5 text-[#38BDF8]" />}>
            3 DEDICATED RENTAL SERVICES IN TRIVANDRUM
          </BadgeTag>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black text-white tracking-tight">
            Choose <span className="text-gradient-cyan">TV Rental</span>,{" "}
            <span className="text-gradient-blue">PS5 Rental</span> or{" "}
            <span className="text-white">Combo</span>
          </h2>
          <p className="mt-4 text-[#94A3B8] text-sm sm:text-lg">
            Whether you need a standalone <strong className="text-white">43&quot; Smart TV with Tripod Stand</strong> for an event, a <strong className="text-white">PS5 Console (GTA 6 Ready)</strong> for home gaming, or the <strong className="text-white">Complete PS5 + TV Combo</strong>, explore each dedicated service below.
          </p>
        </div>

        {/* =====================================================================
            BLOCK 1: DEDICATED TV-ONLY RENTAL SHOWCASE (FOR TV-ONLY CUSTOMERS)
        ===================================================================== */}
        <div id="tv-only-rental" className="scroll-mt-28">
          <GlassCard
            glow
            className="p-6 sm:p-10 lg:p-12 border border-[#06B6D4]/40 bg-gradient-to-br from-[#071526]/95 via-[#0B1220]/95 to-[#030712]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: TV-Only Content & Use Cases */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BadgeTag variant="glow" icon={<Tv className="w-3.5 h-3.5 text-[#22D3EE]" />}>
                    Service 01 • Standalone TV Rental (No Console Needed)
                  </BadgeTag>
                  <span className="px-3 py-1 rounded-full bg-[#06B6D4]/20 border border-[#22D3EE]/40 text-xs font-bold text-[#22D3EE]">
                    ₹999/day for 10+ Days
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  43&quot; 4K Smart TV Rental with Heavy-Duty Tripod Stand
                </h3>

                <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
                  Looking <strong className="text-white">only for a Smart TV on rent in Trivandrum</strong>? Our 43-inch Ultra HD 4K Smart TV comes mounted on a professional, height-adjustable floor tripod stand with HDMI, USB, Wi-Fi screen mirroring, and power cables. Ideal for customers who need a crystal-clear display without any gaming console.
                </p>

                {/* TV-Only Use Cases Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {[
                    {
                      title: "💒 Weddings & Receptions",
                      desc: "Display couple photo slideshows, live stage feeds & welcome videos at auditoriums.",
                    },
                    {
                      title: "🏢 Corporate Expos & Technopark",
                      desc: "Showcase software demos, business presentations & stall videos on a sleek tripod stand.",
                    },
                    {
                      title: "🏏 Live Cricket, IPL & Football",
                      desc: "Host big-screen match screenings, movie nights & family functions at home or clubs.",
                    },
                    {
                      title: "🏠 Temporary Home & Homestay Use",
                      desc: "Rent for 10+ days at just ₹999/day for visiting guests, homestays, or while relocating.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-2xl bg-[#030712]/70 border border-white/10 space-y-1"
                    >
                      <h4 className="text-xs sm:text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-[#94A3B8] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#06B6D4]/10 border border-[#22D3EE]/30 flex items-start gap-2.5 text-xs text-[#CBD5E1]">
                  <Info className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Delivery &amp; Setup Policy:</strong> Our team transports the TV, sets up the tripod stand, connects your HDMI/pendrive, and picks it up after your event. Free delivery in nearby Korani/Attingal hub range; extra delivery charges apply according to location.
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href="/book?type=tv">
                    <MagneticButton variant="primary" size="md">
                      <Calendar className="w-4 h-4" />
                      Book 43&quot; TV Online
                    </MagneticButton>
                  </Link>
                  <a
                    href={getWhatsAppLink(SITE_CONFIG.contact.whatsappTvMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MagneticButton variant="whatsapp" size="md">
                      <MessageCircle className="w-4 h-4" />
                      Book TV on WhatsApp
                    </MagneticButton>
                  </a>
                  <Link href="/tv-rental">
                    <MagneticButton variant="outline" size="md">
                      <span>View TV Rental Hub</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </Link>
                </div>
              </div>

              {/* Right Column: TV Rental Rate Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-[#22D3EE]/40 bg-[#030712]/90 shadow-2xl">
                  <div className="px-6 py-4 bg-gradient-to-r from-[#06B6D4]/25 to-[#2563EB]/20 border-b border-[#22D3EE]/30 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#22D3EE] block">
                        43&quot; Smart TV + Stand
                      </span>
                      <span className="text-base font-black text-white">
                        TV-Only Rental Tiers
                      </span>
                    </div>
                    <Tv className="w-6 h-6 text-[#22D3EE]" />
                  </div>

                  <div className="divide-y divide-white/10">
                    {TV_RENTAL_TIERS.map((tier, idx) => (
                      <div
                        key={idx}
                        className={`px-6 py-4 flex items-center justify-between ${
                          tier.highlight ? "bg-[#06B6D4]/15" : ""
                        }`}
                      >
                        <div>
                          <span className="text-sm font-bold text-white block">
                            {tier.duration}
                          </span>
                          {tier.badge && (
                            <span
                              className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                tier.highlight
                                  ? "bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/40"
                                  : "bg-white/10 text-[#94A3B8]"
                              }`}
                            >
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-black text-white">{tier.price}</span>
                          <span className="text-xs text-[#94A3B8] block">{tier.perDay}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-6 py-4 bg-[#0B1220]/90 border-t border-white/10 text-xs text-[#94A3B8] space-y-1">
                    <div className="flex items-center gap-2 text-white font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE]" />
                      <span>Includes Heavy-Duty Tripod Stand &amp; HDMI</span>
                    </div>
                    <div className="flex items-center gap-2 text-white font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE]" />
                      <span>On-Site Installation &amp; Pickup Included</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* =====================================================================
            BLOCK 2: DEDICATED PS5 CONSOLE RENTAL SHOWCASE (GTA 6 & GAMES)
        ===================================================================== */}
        <div id="ps5-only-rental" className="scroll-mt-28">
          <GlassCard
            glow
            className="p-6 sm:p-10 lg:p-12 border border-[#2563EB]/50 bg-gradient-to-br from-[#0B1536]/95 via-[#0B1220]/95 to-[#030712]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Free vs Premium Games Breakdown */}
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#030712]/90 shadow-2xl p-5 sm:p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#38BDF8] block">
                        Transparent Game Pricing
                      </span>
                      <h4 className="text-lg font-black text-white">
                        Free Games vs. Premium Add-Ons
                      </h4>
                    </div>
                    <Gamepad2 className="w-6 h-6 text-[#38BDF8]" />
                  </div>

                  {/* Included Free Games */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#4ADE80] uppercase tracking-wider">
                        ✓ Limited Free Games Included
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C55E]/20 text-[#4ADE80] font-bold">
                        ₹0 Extra
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {freeGames.map((g) => (
                        <span
                          key={g.id}
                          className="px-2.5 py-1 rounded-lg bg-[#0B1220] border border-[#22C55E]/30 text-xs text-white font-medium"
                        >
                          {g.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Premium Add-On Games (GTA 6 etc.) */}
                  <div className="space-y-2.5 pt-3 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
                        🔥 Premium Titles (GTA 6 Ready)
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#2563EB]/30 text-[#7DD3FC] font-bold">
                        Extra Charge Applies
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {premiumGames.map((g) => (
                        <span
                          key={g.id}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-medium ${
                            g.id === "gta-6-ps5"
                              ? "bg-[#2563EB]/30 border-[#38BDF8] text-white font-bold"
                              : "bg-[#0B1220] border-[#38BDF8]/30 text-[#CBD5E1]"
                          }`}
                        >
                          {g.title}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#94A3B8] pt-1">
                      Select your free included game or add premium titles like <strong>GTA 6</strong> in our booking calculator; extra game charges apply accordingly.
                    </p>
                  </div>

                  {/* Mini GTA 6 & GTA 5 Visual Preview */}
                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <div className="relative h-24 rounded-xl overflow-hidden border border-[#38BDF8]/40">
                      <Image
                        src="/games/gta6.png"
                        alt="GTA 6 PS5 Rental Trivandrum"
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-2">
                        <span className="text-[10px] font-extrabold text-white">
                          🔥 GTA 6 (Premium)
                        </span>
                      </div>
                    </div>
                    <div className="relative h-24 rounded-xl overflow-hidden border border-[#22C55E]/40">
                      <Image
                        src="/games/gtav.png"
                        alt="GTA 5 PS5 Rental Trivandrum"
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-2">
                        <span className="text-[10px] font-extrabold text-[#4ADE80]">
                          ✓ GTA V (Free Included)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: PS5 Console Rental Details */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BadgeTag variant="glow" icon={<Gamepad2 className="w-3.5 h-3.5 text-[#38BDF8]" />}>
                    Service 02 • PlayStation 5 Console Rental
                  </BadgeTag>
                  <span className="px-3 py-1 rounded-full bg-[#2563EB]/25 border border-[#38BDF8]/40 text-xs font-bold text-[#38BDF8]">
                    Starting at ₹949 / Day
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  PS5 Console Doorstep Rental — Starting at ₹949/Day (GTA 6 Available)
                </h3>

                <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
                  Already have a TV or monitor at home? Rent our <strong className="text-white">PlayStation 5 Console starting at ₹949/day</strong> delivered straight to your doorstep in Trivandrum. Every console is 100% sanitized, comes with DualSense wireless controller(s) and HDMI 2.1 cable kit, and includes a curated selection of <strong className="text-white">limited free games</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      title: "🎮 Starting at ₹949 / Day",
                      desc: "Affordable daily & multi-day PS5 console rental rates for students, techies & weekend marathons.",
                    },
                    {
                      title: "✅ Limited Free Games Included",
                      desc: "Play EA SPORTS FC (FIFA), eFootball, Tekken 8, GTA V & It Takes Two at no extra game cost.",
                    },
                    {
                      title: "🔥 GTA 6 & Blockbuster Add-Ons",
                      desc: "Request Grand Theft Auto VI (GTA 6), Spider-Man 2, or God of War Ragnarök with an extra game charge accordingly.",
                    },
                    {
                      title: "🚚 Express Doorstep Delivery",
                      desc: "Delivered across Attingal, Kazhakkoottam, Technopark, Varkala & Trivandrum (delivery charges apply by location).",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-2xl bg-[#030712]/70 border border-white/10 space-y-1"
                    >
                      <h4 className="text-xs sm:text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-[#94A3B8] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href="/book?type=ps5">
                    <MagneticButton variant="primary" size="md">
                      <Calendar className="w-4 h-4" />
                      Book PS5 (Starting at ₹949/d)
                    </MagneticButton>
                  </Link>
                  <a
                    href={getWhatsAppLink(SITE_CONFIG.contact.whatsappPs5Message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MagneticButton variant="whatsapp" size="md">
                      <MessageCircle className="w-4 h-4" />
                      Rent PS5 on WhatsApp
                    </MagneticButton>
                  </a>
                  <Link href="/gaming">
                    <MagneticButton variant="outline" size="md">
                      <span>Browse All 50+ Games</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </Link>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* =====================================================================
            BLOCK 3: DEDICATED PS5 + 43" SMART TV COMBO PACKAGE SHOWCASE
        ===================================================================== */}
        <div id="combo-rental-package" className="scroll-mt-28">
          <GlassCard
            glow
            className="p-6 sm:p-10 lg:p-12 border border-purple-500/40 bg-gradient-to-br from-[#161130]/95 via-[#0B1220]/95 to-[#030712]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BadgeTag variant="glow" icon={<Layers className="w-3.5 h-3.5 text-purple-300" />}>
                    Service 03 • Complete Portable Gaming &amp; Event Suite
                  </BadgeTag>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-bold text-purple-300">
                    Starting at ₹2,299 / Day
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  PS5 Console + 43&quot; 4K Smart TV + Tripod Stand Combo
                </h3>

                <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
                  Want the ultimate plug-and-play gaming arena anywhere in Trivandrum? Our <strong className="text-white">PS5 + 43&quot; Smart TV Combo (starting at ₹2,299/day)</strong> combines our PlayStation 5 console, DualSense controllers, and a 43-inch 4K Smart TV on a heavy-duty tripod stand. Perfect for birthday parties, wedding reception gaming corners, Technopark team events, and weekend house parties!
                </p>

                <div className="flex flex-wrap gap-3 text-xs text-[#CBD5E1] pt-1">
                  {[
                    "PS5 Console + DualSense Controllers",
                    "43\" 4K Smart TV + Tripod Stand",
                    "Limited Free Games Included (GTA 6 Add-On Available)",
                    "Complete On-Site Setup & Pickup (Location delivery applies)",
                  ].map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#030712]/80 border border-purple-400/30"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 p-6 rounded-3xl bg-[#030712]/90 border border-purple-400/30 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                  All-In-One Combo Rate
                </span>
                <div>
                  <span className="text-xs text-[#94A3B8] block">Starting at</span>
                  <span className="text-4xl font-black text-white">₹2,299</span>
                  <span className="text-xs text-[#94A3B8]"> / day</span>
                </div>
                <span className="text-[11px] text-purple-300">
                  Multi-day &amp; 10+ days special discounts available!
                </span>
                <Link href="/book?type=combo" className="w-full pt-2">
                  <MagneticButton variant="primary" size="md" className="w-full justify-center">
                    <Calendar className="w-4 h-4" />
                    Book PS5 + TV Combo
                  </MagneticButton>
                </Link>
                <a
                  href={getWhatsAppLink(
                    "Hello DPS Gaming Hub! I want to book the PS5 + 43\" Smart TV Combo (starting at ₹2,299/day). Please share details and delivery charges for my location."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <MagneticButton variant="whatsapp" size="md" className="w-full justify-center">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp for Combo
                  </MagneticButton>
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* =====================================================================
            DELIVERY PLACES COVERAGE IN TRIVANDRUM
        ===================================================================== */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0B132B]/80 via-[#070D1F] to-[#0B132B]/80 border border-[#2563EB]/30">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#38BDF8] text-xs font-semibold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                Coverage Area • Thiruvananthapuram District
              </div>
              <h3 className="text-2xl font-bold text-white">
                We Deliver TV Rentals, PS5 Rentals &amp; Combos Across Trivandrum
              </h3>
              <p className="text-sm text-[#94A3B8] mt-1 max-w-3xl">
                On-time doorstep delivery for <strong className="text-white">43&quot; Smart TV rentals</strong> (₹1,499/day | ₹999/day for 10+ days), <strong className="text-white">PS5 console rentals</strong> (starting at ₹949/day • GTA 6 available, limited free games included), and <strong className="text-white">PS5 + TV Combos</strong> (starting at ₹2,299/day). Extra delivery charges apply according to location.
              </p>
            </div>
            <Link href="/book" className="shrink-0">
              <MagneticButton variant="primary" size="md">
                <Calendar className="w-4 h-4 text-white" />
                Check Location &amp; Book
              </MagneticButton>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {deliveryPlaces.map((place, idx) =>
              place.href ? (
                <Link
                  key={idx}
                  href={place.href}
                  className="px-3 py-1.5 rounded-lg bg-[#030712]/80 border border-[#1E293B] hover:border-[#38BDF8]/50 text-xs text-[#CBD5E1] font-medium transition-colors hover:text-[#38BDF8]"
                >
                  📍 {place.label}
                </Link>
              ) : (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-[#030712]/80 border border-[#1E293B] text-xs text-[#CBD5E1] font-medium"
                >
                  📍 {place.label}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
