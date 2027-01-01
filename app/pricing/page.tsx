import React from "react";
import { PricingSection } from "@/components/sections/PricingSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { GlassCard } from "@/components/ui/GlassCard";
import { SITE_CONFIG } from "@/constants/site";
import { Calendar, MapPin, Gamepad2 } from "lucide-react";

export const metadata = {
  title: "PS5 & TV Rental Rates in Trivandrum",
  description:
    "Explore transparent PS5 rental rates (₹949/day with limited free games; confirm premium game availability and charges), 43\" Smart TV rental plans (₹1,499/day for 1-day, ₹999/day for 10+ days), with delivery and any add-on charges confirmed before booking in Thiruvananthapuram.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/pricing`,
  },
  openGraph: {
    title: "PS5 & TV Rental Rates in Trivandrum",
    description:
      "Explore transparent PS5 rental rates (₹949/day with limited free games; confirm premium game availability and charges), 43\" Smart TV rental plans (₹1,499/day for 1-day, ₹999/day for 10+ days), with delivery and any add-on charges confirmed before booking in Thiruvananthapuram.",
    url: `${SITE_CONFIG.url}/pricing`,
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <div className="pt-10 sm:pt-14 pb-20 bg-[#030712] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <BadgeTag variant="glow">Honest & Simple Rates</BadgeTag>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          PS5 &amp; TV <span className="text-gradient-blue">Rental Rates</span>
        </h1>
        <p className="text-[#CBD5E1] text-base sm:text-lg max-w-2xl mx-auto">
          Compare advertised starting rates and rental durations. Ask for a quote including delivery, pickup, equipment and games.
        </p>
      </div>

      <PricingSection />

      {/* Special Deals Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <BadgeTag variant="outline">Before You Book</BadgeTag>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2">What to Confirm</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard id="student" className="space-y-4">
            <Calendar className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">Dates & Duration</h3>
            <p className="text-xs text-[#94A3B8]">
              Share your delivery and collection dates; ask about multi-day rental rates and availability.
            </p>
          </GlassCard>

          <GlassCard id="night-pass" className="space-y-4">
            <MapPin className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">Venue & Delivery</h3>
            <p className="text-xs text-[#94A3B8]">
              Share your exact location, venue access and preferred setup time so we can confirm transport and pickup charges.
            </p>
          </GlassCard>

          <GlassCard id="parties" className="space-y-4">
            <Gamepad2 className="w-8 h-8 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white">Equipment & Games</h3>
            <p className="text-xs text-[#94A3B8]">
              Tell us whether you need a console, TV with tripod stand, or both; confirm controller count and game availability.
            </p>
          </GlassCard>
        </div>
      </section>

      <BookingCTA />
    </div>
  );
}
