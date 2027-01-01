import React from "react";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SITE_CONFIG } from "@/constants/site";

export const metadata = {
  title: "Contact DPS Gaming Hub | PS5 and TV Rental Enquiries",
  description:
    "Contact DPS Gaming Hub for PS5 and TV rental enquiries in Trivandrum, Attingal and Varkala. The Korani lounge is opening soon.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: "Contact DPS Gaming Hub | PS5 and TV Rental Enquiries",
    description:
      "Contact DPS Gaming Hub for PS5 and TV rental enquiries in Trivandrum, Attingal and Varkala. The Korani lounge is opening soon.",
    url: `${SITE_CONFIG.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-8 sm:pt-12 pb-20 bg-[#030712] space-y-16">
      <h1 className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-4xl sm:text-5xl font-black">Contact DPS Gaming Hub for Rental Enquiries</h1>
      <LocationMapSection />
      <BookingCTA />
    </div>
  );
}
