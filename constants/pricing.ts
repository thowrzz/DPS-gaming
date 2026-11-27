export interface PricingTier {
  id: string;
  name: string;
  price: string;
  duration: string;
  popular?: boolean;
  tagline: string;
  features: string[];
  ctaText: string;
  whatsappMessage?: string;
  category?: "rental" | "lounge" | "tv";
}

export interface TvRentalTier {
  duration: string;
  price: string;
  perDay?: string;
  highlight?: boolean;
  badge?: string;
}

export const TV_RENTAL_TIERS: TvRentalTier[] = [
  {
    duration: "1 Day",
    price: "₹1,499",
    perDay: "/day + location delivery",
    badge: "1-Day Event",
  },
  {
    duration: "2–4 Days",
    price: "₹1,299",
    perDay: "/day",
    badge: "Short Event (Save ₹200/day)",
  },
  {
    duration: "5–9 Days",
    price: "₹1,149",
    perDay: "/day",
    badge: "Weekly Value (Save ₹350/day)",
  },
  {
    duration: "10+ Days",
    price: "₹999",
    perDay: "/day",
    highlight: true,
    badge: "Best Long-Term Rate (10+ Days)",
  },
];

export const TV_RENTAL_NOTES = [
  {
    label: "10+ Days Special Rate",
    value: "Rent for 10 or more days at just ₹999/day — ideal for exhibitions, extended family functions, tournaments, and home stays.",
  },
  {
    label: "Location-Based Delivery",
    value: "Free doorstep delivery in select nearby hubs around Korani/Attingal. For other places across Trivandrum, an extra delivery & pickup charge applies according to your location and distance.",
  },
  {
    label: "Games & Add-On Policy (PS5)",
    value: "PS5 rentals include a limited selection of popular free games. Specific premium or new-release titles (like GTA 6, Spider-Man 2, etc.) carry an additional game charge accordingly.",
  },
  {
    label: "Payment & Security",
    value: "35% advance at booking and 65% at the time of delivery/hand-over. Valid ID proof / security deposit as applicable.",
  },
];

export const RENTAL_TIERS: PricingTier[] = [
  {
    id: "ps5-rental",
    name: "PS5 Console Rental",
    price: "₹949",
    duration: "Starting at ₹949 / Day • GTA 6 & Top Titles Available",
    popular: true,
    category: "rental",
    tagline: "Play More. Pay Less — Next Level Gaming At Your Doorstep",
    features: [
      "Starting at ₹949/day with Limited Free Games Included",
      "Extra Charges Apply for Select Premium Games (GTA 6, Spider-Man 2, etc.)",
      "Doorstep Delivery Across Trivandrum (Delivery charges apply by location)",
      "DualSense Wireless Controller & High-Speed HDMI Cable Kit",
      "Well Maintained, 100% Tested & Sanitized Console",
      "24/7 Customer Support & Quick WhatsApp Booking",
    ],
    ctaText: "Book PS5 Rental",
    whatsappMessage: "Hello DPS Gaming Hub! I want to rent a PS5 Console (starting at ₹949/day). Please share the free games list, GTA 6 / premium game charges, and delivery charge for my location.",
  },
  {
    id: "tv-rental",
    name: "43\" Smart TV Rental",
    price: "₹1,499",
    duration: "1 Day (₹999/day for 10+ Days)",
    popular: true,
    category: "rental",
    tagline: "Rent It. Love It — Events, Weddings, Parties & Home Use",
    features: [
      "43\" Ultra High Definition 4K Smart TV Display",
      "Heavy Duty Adjustable Tripod Stand Included",
      "1 Day: ₹1,499/day | 10+ Days: ₹999/day",
      "2–4 Days: ₹1,299/day | 5–9 Days: ₹1,149/day",
      "On-Site Setup & Installation (Delivery charges apply by location)",
      "Weddings, Birthdays, Corporate Expos & Match Screenings",
    ],
    ctaText: "Book TV Rental",
    whatsappMessage: "Hello DPS Gaming Hub! I want to rent a 43\" Smart TV (₹1,499 for 1 day / ₹999/day for 10+ days). Please share availability and delivery charges for my location.",
  },
  {
    id: "ps5-tv-combo",
    name: "PS5 + 43\" Smart TV Combo",
    price: "₹2,299",
    duration: "Per Day (Custom Multi-Day Discounts)",
    category: "rental",
    tagline: "Complete Portable Gaming & Event Entertainment Suite",
    features: [
      "PS5 Console + 43\" 4K Smart TV + Heavy-Duty Tripod Stand",
      "Limited Free Games Included (GTA 6 & premium games available as add-on)",
      "DualSense Controllers & Complete Wiring Setup",
      "Doorstep Transport & Setup (Delivery charges apply by location)",
      "Ideal for Weddings, Birthday Parties & Tech Expos",
      "Special Combo Savings for 10+ Days Bookings",
    ],
    ctaText: "Book PS5 + TV Combo",
    whatsappMessage: "Hello DPS Gaming Hub! I want to rent the PS5 + 43\" Smart TV Combo for my event. Please share combo pricing, game options, and delivery charges for my location.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "student-pass",
    name: "Student Pass",
    price: "₹89",
    duration: "per hour (Mon - Thu)",
    category: "lounge",
    tagline: "Student friendly pricing for after-college gaming.",
    features: [
      "Premium PS5 Console Access",
      "High Refresh Rate Display",
      "Curated Free Games Included (Premium titles extra)",
      "Student ID Required at Entry",
      "Valid Monday to Thursday",
    ],
    ctaText: "Claim Offer",
  },
  {
    id: "standard-pass",
    name: "Standard Pass",
    price: "₹99",
    duration: "per hour",
    popular: true,
    category: "lounge",
    tagline: "Full access to high-refresh displays & multiplayer lounge.",
    features: [
      "Premium PS5 Console Access (GTA 6 Ready)",
      "High Refresh Rate Display",
      "Multiplayer Gaming Access",
      "Air-conditioned Comfort Lounge",
      "Fast Stable Fiber Internet",
    ],
    ctaText: "Book Now",
  },
  {
    id: "weekend-pass",
    name: "Weekend Pass",
    price: "₹149",
    duration: "per hour",
    category: "lounge",
    tagline: "Peak hour gaming pass with priority station booking.",
    features: [
      "Peak Hour Gaming Access",
      "Priority Station Booking",
      "Multiplayer 2v2 & 4v4 Access",
      "Weekend Event Entry",
      "Complimentary Refreshment",
    ],
    ctaText: "Reserve",
  },
  {
    id: "birthday-package",
    name: "Birthday Package",
    price: "₹1,999",
    duration: "Starting from",
    category: "lounge",
    tagline: "Celebrate birthdays and special occasions with your squad.",
    features: [
      "Private Gaming Session Zone",
      "Reserved Lounge for Squad",
      "Multiplayer Gaming Access",
      "Birthday Decorations (Optional)",
      "Dedicated Staff Concierge",
    ],
    ctaText: "Enquire Now",
  },
];
