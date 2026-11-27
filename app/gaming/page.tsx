"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GAMES_LIBRARY } from "@/constants/games";
import { GlassCard } from "@/components/ui/GlassCard";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Gamepad2, Tv, Headphones, Sparkles, CheckCircle2, Info } from "lucide-react";

export default function GamingPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Free Included", "Premium Add-On", "Sports", "Action", "Fighting", "Racing", "Co-op", "FPS"];

  const filteredGames =
    activeCategory === "All"
      ? GAMES_LIBRARY
      : activeCategory === "Free Included" || activeCategory === "Premium Add-On"
      ? GAMES_LIBRARY.filter((g) => g.pricingTier === activeCategory)
      : GAMES_LIBRARY.filter((g) => g.category === activeCategory);

  return (
    <div className="pt-10 sm:pt-14 pb-20 space-y-16 bg-[#030712]">
      {/* Gaming Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <BadgeTag variant="glow" icon={<Gamepad2 className="w-3.5 h-3.5 text-[#38BDF8]" />}>
          PS5 Games Library • GTA 6 Available
        </BadgeTag>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          GTA 6 &amp; 50+ PS5 Titles. <br />
          <span className="text-gradient-blue">Free Bundle + Premium Add-Ons.</span>
        </h1>
        <p className="text-[#CBD5E1] text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Every PS5 console rental (<strong className="text-white">starting at ₹949/day</strong>) includes a curated bundle of <strong className="text-white">limited free games</strong> (EA FC, eFootball, Tekken 8, GTA V, It Takes Two). Want <strong className="text-[#38BDF8]">Grand Theft Auto VI (GTA 6)</strong>, Spider-Man 2, or other blockbuster releases? Add any premium title for a small extra charge accordingly!
        </p>

        {/* Transparent Policy Pill */}
        <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-[#0B1220]/90 border border-[#38BDF8]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-left">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">How Our PS5 Game Pricing Works:</strong>
              <span className="text-[#94A3B8]">
                • <strong className="text-[#22C55E]">Limited Free Games:</strong> Included free with every PS5 rental (starting at ₹949/day).<br />
                • <strong className="text-[#38BDF8]">Premium Titles (GTA 6, etc.):</strong> Extra game charges apply accordingly per title/duration.
              </span>
            </div>
          </div>
          <Link href="/book?type=ps5" className="shrink-0 w-full sm:w-auto">
            <MagneticButton variant="primary" size="sm" className="w-full sm:w-auto justify-center">
              Choose Games &amp; Book →
            </MagneticButton>
          </Link>
        </div>
      </section>

      {/* Category Tabs Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-[#38BDF8]/40"
                  : "bg-[#0B1220] text-[#CBD5E1] border border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {cat === "Free Included" ? "✅ Free Included Games" : cat === "Premium Add-On" ? "🔥 Premium Games (Extra Charge)" : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Games Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => {
            const isFree = game.pricingTier === "Free Included";
            return (
              <GlassCard key={game.id} glow className="flex flex-col justify-between p-0 overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={game.image}
                    alt={game.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border backdrop-blur-md ${
                        isFree
                          ? "bg-[#22C55E]/25 text-[#4ADE80] border-[#22C55E]/40"
                          : "bg-[#2563EB]/30 text-[#7DD3FC] border-[#38BDF8]/50"
                      }`}
                    >
                      {isFree ? "✓ Free With Rental" : "★ Premium (Extra Charge)"}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <BadgeTag variant="glow">{game.fps}</BadgeTag>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-[#38BDF8] tracking-widest">
                        {game.category} • {game.players}
                      </span>
                      <span className={`text-[11px] font-semibold ${isFree ? "text-[#4ADE80]" : "text-[#38BDF8]"}`}>
                        {game.pricingNote}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight">{game.title}</h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{game.description}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#CBD5E1]">{game.resolution}</span>
                    <Link href={`/book?type=ps5`}>
                      <MagneticButton variant={isFree ? "secondary" : "primary"} size="sm">
                        {isFree ? "Rent Free" : "Add to Rental"}
                      </MagneticButton>
                    </Link>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Hardware Breakdown Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <BadgeTag variant="outline">Flagship Hardware</BadgeTag>
          <h2 className="text-3xl font-extrabold text-white">Station Technical Specs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard id="display" className="space-y-4">
            <Tv className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">Ultra High-Definition Displays</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              43-inch 4K Ultra High-Definition panels with smooth high frame-rate mode and heavy-duty tripod stands for events &amp; rentals (₹1,499 for 1 day | ₹999/day for 10+ days).
            </p>
          </GlassCard>

          <GlassCard id="controllers" className="space-y-4">
            <Gamepad2 className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">DualSense Edge Controllers</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Pro wireless controllers with customizable back paddles, hair-trigger locks, and anti-slip rubber grips for GTA 6, EA FC &amp; Tekken 8.
            </p>
          </GlassCard>

          <GlassCard id="audio" className="space-y-4">
            <Headphones className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">PULSE 3D Spatial Audio</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Custom acoustic headphones tuned specifically for 3D positional sound cues in competitive titles.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
