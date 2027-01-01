import React from "react";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { SITE_CONFIG } from "@/constants/site";

export const metadata = {
  robots: { index: false, follow: true },
  title: "DPS Lounge VIP Membership | Premium PS5 Gaming Kerala",
  description:
    "Memberships are not currently available to book. Ask about PS5 or TV rentals for your own event.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/membership`,
  },
  openGraph: {
    title: "DPS Lounge VIP Membership | Premium PS5 Gaming Kerala",
    description:
      "Memberships are not currently available to book. Ask about PS5 or TV rentals for your own event.",
    url: `${SITE_CONFIG.url}/membership`,
    type: "website",
  },
};

export default function MembershipPage() {
  return (
    <div className="pt-10 sm:pt-14 pb-20 bg-[#030712] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <BadgeTag variant="glow">VIP Player Clubs</BadgeTag>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          Privilege Pass & <span className="text-gradient-blue">VIP Tiers</span>
        </h1>
        <p className="text-[#CBD5E1] text-base sm:text-lg max-w-2xl mx-auto">
          Memberships are not currently available to book. Our current service is equipment rental.
        </p>
      </div>

      <BookingCTA />
    </div>
  );
}
