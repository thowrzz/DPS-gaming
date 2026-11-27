"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Gamepad2,
  Tv,
  Calendar,
  Clock,
  Users,
  Send,
  CheckCircle2,
  Shield,
  Truck,
  Sparkles,
  MapPin,
  Info,
} from "lucide-react";
import { PRICING_TIERS, RENTAL_TIERS, TV_RENTAL_TIERS } from "@/constants/pricing";
import { GAMES_LIBRARY } from "@/constants/games";
import { TV_RENTAL_LOCATIONS } from "@/constants/tv-locations";
import { SITE_CONFIG } from "@/constants/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BadgeTag } from "@/components/ui/BadgeTag";

type BookingMode = "ps5" | "tv" | "combo" | "lounge";

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialTypeParam = searchParams.get("type") as BookingMode | null;
  const initialPassId = searchParams.get("pass") || PRICING_TIERS[1].id;

  const [mode, setMode] = useState<BookingMode>(
    initialTypeParam && ["ps5", "tv", "combo", "lounge"].includes(initialTypeParam)
      ? initialTypeParam
      : searchParams.get("pass")
      ? "lounge"
      : "ps5"
  );

  const [selectedPass, setSelectedPass] = useState(initialPassId);
  const [selectedFreeGame, setSelectedFreeGame] = useState("FIFA / EA SPORTS FC");
  const [selectedPremiumGames, setSelectedPremiumGames] = useState<string[]>([
    "Grand Theft Auto VI (GTA 6)",
  ]);
  const [rentalDays, setRentalDays] = useState<number>(1);
  const [deliveryLocation, setDeliveryLocation] = useState<string>("Attingal (Hub Zone)");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("10:00 AM (Morning)");
  const [players, setPlayers] = useState("2 Players (2 Controllers)");

  const freeGames = GAMES_LIBRARY.filter((g) => g.pricingTier === "Free Included");
  const premiumGames = GAMES_LIBRARY.filter((g) => g.pricingTier === "Premium Add-On");

  const togglePremiumGame = (title: string) => {
    setSelectedPremiumGames((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  // Calculate dynamic TV per-day price based on duration
  const getTvPerDayRate = (days: number) => {
    if (days >= 10) return 999;
    if (days >= 5) return 1149;
    if (days >= 2) return 1299;
    return 1499;
  };

  const getEstimatedPerDay = () => {
    if (mode === "ps5") return 949;
    if (mode === "tv") return getTvPerDayRate(rentalDays);
    if (mode === "combo") {
      return rentalDays >= 10 ? 1849 : 2299;
    }
    const currentPass = PRICING_TIERS.find((p) => p.id === selectedPass) || PRICING_TIERS[0];
    return parseInt(currentPass.price.replace(/[^0-9]/g, ""), 10) || 99;
  };

  const perDayRate = getEstimatedPerDay();
  const totalBaseEstimate = mode === "lounge" ? perDayRate : perDayRate * rentalDays;
  const isNearHub =
    deliveryLocation.includes("Attingal") ||
    deliveryLocation.includes("Alamcode") ||
    deliveryLocation.includes("Mangalapuram") ||
    deliveryLocation.includes("Thonnakkal");

  const currentPass = PRICING_TIERS.find((p) => p.id === selectedPass) || PRICING_TIERS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let bookingSummary = "";

    if (mode === "lounge") {
      bookingSummary = `🎮 *DPS GAMING HUB - LOUNGE RESERVATION*
----------------------------------------
*Name:* ${name || "Guest Gamer"}
*Phone:* ${phone || "Not provided"}
*Pass Selected:* ${currentPass.name} (${currentPass.price})
*Free Game:* ${selectedFreeGame}
*Premium Add-On Game(s):* ${selectedPremiumGames.length > 0 ? selectedPremiumGames.join(", ") + " (Extra charge applies)" : "None"}
*Players:* ${players}
*Date:* ${date}
*Time Slot:* ${time}
----------------------------------------
Location: Korani Lounge (Between Attingal & Kazhakkoottam)
Please confirm my station reservation!`;
    } else {
      const serviceLabel =
        mode === "ps5"
          ? "PS5 Console Doorstep Rental"
          : mode === "tv"
          ? "43\" 4K Smart TV + Tripod Stand Rental"
          : "PS5 Console + 43\" Smart TV Combo Rental";

      bookingSummary = `🚚 *DPS GAMING HUB - DOORSTEP RENTAL BOOKING*
----------------------------------------
*Service:* ${serviceLabel}
*Name:* ${name || "Customer"}
*Phone:* ${phone || "Not provided"}
*Delivery Location:* ${deliveryLocation} (${isNearHub ? "Hub Zone" : "Extra location delivery charge as applicable"})
*Start Date:* ${date} (${time})
*Duration:* ${rentalDays} Day(s) (Starting at ₹${perDayRate}/day)
*Estimated Base Total:* Starting at ₹${totalBaseEstimate.toLocaleString("en-IN")} + applicable game/delivery charges
${
  mode !== "tv"
    ? `*Included Free Game:* ${selectedFreeGame}
*Premium Game Add-Ons:* ${
        selectedPremiumGames.length > 0
          ? selectedPremiumGames.join(", ") + " (Extra game charge applies)"
          : "None (Only Free Games)"
      }
*Controllers:* ${players}`
    : `*Stand & Cables:* Heavy-Duty Tripod Stand & HDMI Included`
}
----------------------------------------
Please confirm availability and exact delivery charge for ${deliveryLocation}!`;
    }

    const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      bookingSummary
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const allLocations = [
    "Attingal (Hub Zone)",
    "Alamcode (Hub Zone)",
    "Mangalapuram (Hub Zone)",
    "Thonnakkal & Technocity (Hub Zone)",
    ...TV_RENTAL_LOCATIONS.filter(
      (l) => !["Attingal", "Alamcode", "Mangalapuram", "Thonnakkal"].includes(l)
    ),
    "Trivandrum City / Other Area",
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 py-8 sm:py-12">
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <BadgeTag variant="glow" icon={<Shield className="w-3.5 h-3.5 text-[#38BDF8]" />}>
          Instant Online &amp; WhatsApp Booking Calculator
        </BadgeTag>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Book <span className="text-gradient-blue">PS5 (GTA 6), 43&quot; TV</span> or Lounge
        </h1>
        <p className="text-[#CBD5E1] text-sm sm:text-base">
          Customize your rental duration (special <strong className="text-[#38BDF8]">₹999/day for 10+ days TV rental</strong>), choose free or premium games like <strong className="text-white">GTA 6</strong>, and select your Trivandrum delivery location.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
        {[
          { id: "ps5", label: "PS5 Rental", sub: "Starting at ₹949/day", icon: Gamepad2 },
          { id: "tv", label: "43\" TV Rental", sub: "₹1,499 (10+d: ₹999)", icon: Tv },
          { id: "combo", label: "PS5 + TV Combo", sub: "Starting at ₹2,299/d", icon: Sparkles },
          { id: "lounge", label: "Korani Lounge", sub: "Starting at ₹89/hr", icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as BookingMode)}
              className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                active
                  ? "bg-gradient-to-br from-[#2563EB]/30 to-[#06B6D4]/20 border-[#38BDF8] shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                  : "bg-[#0B1220]/80 border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${active ? "text-[#38BDF8]" : "text-[#94A3B8]"}`} />
                {active && (
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
                )}
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white">{tab.label}</div>
                <div className="text-[10px] sm:text-xs text-[#38BDF8] font-medium mt-0.5">
                  {tab.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <GlassCard className="p-5 sm:p-10 border border-[#38BDF8]/30">
        <form onSubmit={handleBookingSubmit} className="space-y-8">
          {/* RENTAL DURATION & LOCATION (For PS5, TV, Combo) */}
          {mode !== "lounge" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-3">
                <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  1. Rental Duration &amp; Delivery Location
                </label>
                <span className="text-[11px] text-[#38BDF8] bg-[#2563EB]/15 px-3 py-1 rounded-full border border-[#38BDF8]/30 font-semibold">
                  {mode === "tv"
                    ? "💡 Tip: Select 10+ Days for ₹999/day special rate!"
                    : "💡 Free games included • GTA 6 & premium games available"}
                </span>
              </div>

              {/* Quick Duration Pills */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#CBD5E1]">
                    Number of Rental Days: <strong className="text-white text-base">{rentalDays} {rentalDays === 1 ? "Day" : "Days"}</strong>
                  </span>
                  <span className="text-xs font-bold text-[#38BDF8]">
                    Starting at ₹{perDayRate}/day
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { days: 1, label: "1 Day", tag: mode === "tv" ? "₹1,499/d" : "Standard" },
                    { days: 2, label: "2 Days", tag: mode === "tv" ? "₹1,299/d" : "Weekend" },
                    { days: 5, label: "5 Days", tag: mode === "tv" ? "₹1,149/d" : "Weekly" },
                    { days: 10, label: "10 Days 🔥", tag: mode === "tv" ? "₹999/day" : "Best Value" },
                    { days: 15, label: "15 Days 🔥", tag: mode === "tv" ? "₹999/day" : "Long Term" },
                  ].map((preset) => (
                    <button
                      key={preset.days}
                      type="button"
                      onClick={() => setRentalDays(preset.days)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        rentalDays === preset.days
                          ? "bg-[#2563EB]/25 border-[#38BDF8] text-white"
                          : "bg-[#0B1220] border-white/10 text-[#CBD5E1] hover:border-white/25"
                      }`}
                    >
                      <div className="text-xs font-bold">{preset.label}</div>
                      <div className="text-[10px] text-[#38BDF8]">{preset.tag}</div>
                    </button>
                  ))}
                </div>

                <input
                  type="range"
                  min={1}
                  max={30}
                  value={rentalDays}
                  onChange={(e) => setRentalDays(parseInt(e.target.value, 10))}
                  className="w-full accent-[#38BDF8] cursor-pointer mt-2"
                />
              </div>

              {/* Delivery Location Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Delivery Place in Trivandrum
                  </label>
                  <select
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  >
                    {allLocations.map((loc) => (
                      <option key={loc} value={loc} className="bg-[#0B1220]">
                        {loc}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#94A3B8] flex items-start gap-1.5 pt-1">
                    <Info className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      {isNearHub
                        ? "Fast hub zone delivery! Minimal or free delivery within standard hub range."
                        : "Note: Extra delivery & pickup charge applies according to your exact location and distance from Korani Hub."}
                    </span>
                  </p>
                </div>

                {mode !== "tv" && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                      Controllers / Players
                    </label>
                    <select
                      value={players}
                      onChange={(e) => setPlayers(e.target.value)}
                      className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                    >
                      <option value="1 Player (1 DualSense Controller)">1 Player (1 DualSense Controller)</option>
                      <option value="2 Players (2 Controllers)">2 Players (2 DualSense Controllers)</option>
                      <option value="4 Players Party Pack (Extra Controllers)">4 Players Party Pack (Extra Controller Charge)</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* LOUNGE PASS SELECTION */
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-2">
                <Gamepad2 className="w-4 h-4" />
                1. Select Korani Lounge Pass Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRICING_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    onClick={() => setSelectedPass(tier.id)}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 ${
                      selectedPass === tier.id
                        ? "bg-[#2563EB]/20 border-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                        : "bg-[#0B1220]/60 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{tier.name}</span>
                      <span className="text-sm font-black text-[#38BDF8]">{tier.price}</span>
                    </div>
                    <span className="text-xs text-[#94A3B8] block mt-1">{tier.tagline}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: GAMES SELECTION (Free vs Premium Add-On with Extra Charge) */}
          {mode !== "tv" && (
            <div className="space-y-5 pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4" />
                  2. Select Free Games &amp; Premium Add-On Titles (GTA 6 Available)
                </label>
                <span className="text-[11px] text-[#94A3B8]">
                  Limited free games included • Premium games have extra charge accordingly
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Free Games Dropdown */}
                <div className="p-4 rounded-2xl bg-[#0B1220]/90 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                      Primary Free Included Game
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#22C55E]/20 text-[#22C55E]">
                      FREE WITH RENTAL
                    </span>
                  </div>
                  <select
                    value={selectedFreeGame}
                    onChange={(e) => setSelectedFreeGame(e.target.value)}
                    className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  >
                    {freeGames.map((game) => (
                      <option key={game.id} value={game.title} className="bg-[#0B1220]">
                        {game.title} — FREE Included
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#94A3B8]">
                    Included at no extra cost with your PS5 rental.
                  </p>
                </div>

                {/* Premium Games Checkboxes (GTA 6 etc.) */}
                <div className="p-4 rounded-2xl bg-[#0B1220]/90 border border-[#38BDF8]/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                      Premium / On-Demand Games
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8]">
                      EXTRA CHARGE APPLIES
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                    {premiumGames.map((game) => {
                      const checked = selectedPremiumGames.includes(game.title);
                      return (
                        <button
                          key={game.id}
                          type="button"
                          onClick={() => togglePremiumGame(game.title)}
                          className={`p-2 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                            checked
                              ? "bg-[#2563EB]/25 border-[#38BDF8] text-white font-semibold"
                              : "bg-[#030712]/60 border-white/10 text-[#CBD5E1] hover:border-white/25"
                          }`}
                        >
                          <span className="truncate pr-1">{game.title}</span>
                          <span className="text-[10px] text-[#38BDF8] shrink-0">
                            {checked ? "✓ Added" : "+ Add"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    Select GTA 6 or other premium titles; extra game fee will be shared on WhatsApp according to your rental days.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DATE & TIME */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                3. Delivery / Booking Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Preferred Time Slot (24/7 Service)
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              >
                <option value="08:00 AM (Morning Delivery)">08:00 AM (Morning)</option>
                <option value="10:00 AM (Morning)">10:00 AM (Morning)</option>
                <option value="12:00 PM (Noon)">12:00 PM (Noon)</option>
                <option value="02:00 PM (Afternoon)">02:00 PM (Afternoon)</option>
                <option value="04:00 PM (Evening)">04:00 PM (Evening)</option>
                <option value="06:00 PM (Prime Evening)">06:00 PM (Prime Evening)</option>
                <option value="08:00 PM (Night)">08:00 PM (Night Session)</option>
                <option value="10:00 PM (Night Owl)">10:00 PM (Night Owl Session)</option>
                <option value="12:00 AM (Midnight)">12:00 AM (Midnight Session)</option>
              </select>
            </div>
          </div>

          {/* STEP 4: CONTACT INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Mobile / WhatsApp Number
              </label>
              <input
                type="tel"
                placeholder="+91 Mobile Number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </div>
          </div>

          {/* LIVE ESTIMATE SUMMARY BOX */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0B1220] via-[#111C35] to-[#0B1220] border border-[#38BDF8]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs text-[#94A3B8] block">
                Booking Summary:{" "}
                <strong className="text-white">
                  {mode === "ps5"
                    ? `PS5 Console Rental (${rentalDays} Day${rentalDays > 1 ? "s" : ""})`
                    : mode === "tv"
                    ? `43" Smart TV Rental (${rentalDays} Day${rentalDays > 1 ? "s" : ""})`
                    : mode === "combo"
                    ? `PS5 + 43" Smart TV Combo (${rentalDays} Day${rentalDays > 1 ? "s" : ""})`
                    : `${currentPass.name} (Korani Lounge)`}
                </strong>
              </span>
              <span className="text-xs text-[#38BDF8] font-medium block">
                {mode !== "lounge"
                  ? `Location: ${deliveryLocation} • Starting at ₹${perDayRate}/day`
                  : `${currentPass.duration}`}
              </span>
              <span className="text-[11px] text-[#94A3B8] block">
                {mode !== "tv" && selectedPremiumGames.length > 0
                  ? `+ Premium add-ons (${selectedPremiumGames.join(", ")}) & location delivery extra as applicable`
                  : "+ Location delivery charge extra as applicable outside free hub range"}
              </span>
            </div>
            <div className="text-center sm:text-right shrink-0">
              <span className="text-[10px] uppercase tracking-wider text-[#38BDF8] font-bold block">
                Starting At (Base Estimate)
              </span>
              <span className="text-3xl font-black text-white">
                ₹{totalBaseEstimate.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <MagneticButton variant="whatsapp" size="lg" type="submit" className="w-full justify-center">
            <Send className="w-5 h-5 fill-white text-[#16A34A]" />
            Confirm &amp; Send WhatsApp Booking Ticket
          </MagneticButton>
        </form>
      </GlassCard>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="text-center py-24 text-white">Loading booking calculator...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
