export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Location & Access" | "Hardware & Displays" | "Bookings & Rates" | "Tournaments & Events" | "TV Rental";
}

export const FAQS_LIST: FAQItem[] = [
  {
    id: "faq-gta6-games-policy",
    question: "Is GTA 6 available, and are all PS5 games free with the rental?",
    answer:
      "Yes, we have Grand Theft Auto VI (GTA 6) along with 50+ flagship PS5 titles! Every PS5 rental (starting at ₹949/day) includes a curated bundle of limited free games (such as EA FC / FIFA, eFootball, Tekken 8, GTA V, and It Takes Two). Specific premium or blockbuster titles like GTA 6, Marvel's Spider-Man 2, or custom game requests carry a small extra game charge accordingly.",
    category: "Hardware & Displays",
  },
  {
    id: "faq-tv-rental-10plus-days",
    question: "What is the cost of 43-inch Smart TV rental for 1 day vs 10+ days?",
    answer:
      "Our 43-inch Smart TV rental with a heavy-duty tripod stand starts at ₹1,499/day for a 1-day event. Multi-day rates reduce significantly: ₹1,299/day for 2–4 days, ₹1,149/day for 5–9 days, and a special rate of ₹999/day when you rent for 10+ days!",
    category: "TV Rental",
  },
  {
    id: "faq-delivery-charges-location",
    question: "Are there extra delivery charges based on location?",
    answer:
      "We offer free doorstep delivery within our immediate Korani and Attingal hub zone. For other areas across Thiruvananthapuram (such as Kazhakkoottam, Varkala, Pothencode, Nedumangad, Thiruvallam, Thirumala, Sreekaryam, Ulloor, Parippally, or Kattakada), an extra delivery and pickup charge applies according to your exact location and distance.",
    category: "Location & Access",
  },
  {
    id: "faq-247-prebooking",
    question: "What are your operating hours and how do I book?",
    answer:
      "DPS Gaming Hub operates 24/7 for doorstep rental bookings and Korani lounge pre-bookings! Use our online booking page (/book) to pick your rental gear (PS5, 43\" Smart TV, or Combo) or lounge pass, select your games and location, and send an instant booking ticket via WhatsApp.",
    category: "Bookings & Rates",
  },
  {
    id: "faq-location",
    question: "Where is DPS Gaming Hub located?",
    answer:
      "DPS Gaming Hub is located at Korani Junction along the main NH66 highway, situated precisely between Attingal and Kazhakkoottam in Thiruvananthapuram (Trivandrum), Kerala. It is just a 5-minute drive from Attingal and 10 minutes from Technopark Kazhakkoottam.",
    category: "Location & Access",
  },
  {
    id: "faq-near-attingal",
    question: "Is there a PS5 Gaming Lounge & Rental hub near Attingal?",
    answer:
      "Yes! DPS Gaming Hub in Korani is the premier 24/7 PS5 gaming lounge and rental delivery hub serving Attingal, Alamcode, Mangalapuram, Kaniyapuram, and Kazhakkoottam. We feature Apple-inspired luxury interiors, Ultra High-Definition Displays, and DualSense Edge controllers.",
    category: "Location & Access",
  },
  {
    id: "faq-near-technopark",
    question: "Is DPS Gaming Hub accessible from Technopark Kazhakkoottam?",
    answer:
      "Absolutely. Technopark IT professionals can reach our lounge in approximately 10 to 12 minutes via the NH66 highway, or order doorstep PS5 & 43\" Smart TV delivery directly to apartments and office campuses in Kazhakkoottam and Kariavattom.",
    category: "Location & Access",
  },
  {
    id: "faq-displays",
    question: "What display technology and controllers do you provide?",
    answer:
      "Every gaming station features high-grade Ultra High-Definition HDR displays supporting Variable Refresh Rate (VRR). Gamers play on PlayStation 5 consoles using DualSense and DualSense Edge wireless controllers.",
    category: "Hardware & Displays",
  },
  {
    id: "faq-parking",
    question: "Is free parking available at the lounge?",
    answer:
      "Yes, DPS Gaming Hub offers complimentary dedicated car and two-wheeler parking directly in front of the venue for all guests.",
    category: "Location & Access",
  },
  {
    id: "faq-tournaments",
    question: "Do you host esports gaming tournaments in Kerala?",
    answer:
      "We host competitive esports tournaments for EA FC, Tekken 8, and Call of Duty with cash prize pools, trophies, and regional leaderboard rankings.",
    category: "Tournaments & Events",
  },
  {
    id: "faq-tv-rental-trivandrum",
    question: "Which areas in Trivandrum do you cover for TV and PS5 rental?",
    answer:
      "We deliver 43-inch Smart TVs and PS5 consoles across Trivandrum including Attingal, Alamcode, Mangalapuram, Thonnakkal, Pothencode, Pallippuram, Murukkumpuzha, Kaniyapuram, Chirayinkeezhu, Kadakkavoor, Kazhakkoottam, Kariavattom, Sreekaryam, Ulloor, Varkala, Vamanapuram, Kallambalam, Kilimanoor, Kallara, Nedumangad, Vembayam, Navaikulam, Parippally, Thiruvallam, and Thirumala. Delivery charges vary by distance.",
    category: "TV Rental",
  },
  {
    id: "faq-tv-rental-events",
    question: "Can I rent a TV for a wedding or birthday party in Trivandrum?",
    answer:
      "Absolutely. Our 43-inch Smart TV with heavy-duty adjustable tripod stand is ideal for wedding halls, birthday parties, corporate expos, and community events in Trivandrum. We handle delivery, on-site setup, and pickup.",
    category: "TV Rental",
  },
  {
    id: "faq-ps5-tv-combo",
    question: "Can I rent both a PS5 (with GTA 6) and a 43\" Smart TV together?",
    answer:
      "Yes! We offer a PS5 + 43\" Smart TV combo rental package starting at ₹2,299/day, perfect for gaming events, weddings, and birthday parties. You can choose from our included free games or add premium titles like GTA 6.",
    category: "TV Rental",
  },
];
