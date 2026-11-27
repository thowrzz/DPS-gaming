import React from "react";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SITE_CONFIG } from "@/constants/site";

export const metadata = {
  title: "Contact & Directions | DPS Gaming Hub Korani, Kerala",
  description:
    "Get driving directions, Google Maps location, opening hours, and WhatsApp contact for DPS Gaming Hub located at Korani Junction between Attingal and Kazhakkoottam.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: "Contact & Directions | DPS Gaming Hub Korani, Kerala",
    description:
      "Get driving directions, Google Maps location, opening hours, and WhatsApp contact for DPS Gaming Hub located at Korani Junction between Attingal and Kazhakkoottam.",
    url: `${SITE_CONFIG.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-8 sm:pt-12 pb-20 bg-[#030712] space-y-16">
      <LocationMapSection />
      <BookingCTA />
    </div>
  );
}
