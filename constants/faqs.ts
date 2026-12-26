export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Location & Access" | "Hardware & Displays" | "Bookings & Rates" | "Tournaments & Events" | "TV Rental";
}

export const FAQS_LIST: FAQItem[] = [
  {
    id: "faq-gta6-games-policy",
    question: "Is titles subject to availability, and are all PS5 games free with the rental?",
    answer:
      "Ask about title availability before booking. The team can confirm included games and any premium game charges for your dates.",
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
      "Send online rental enquiries anytime. Choose PS5, Smart TV or combo and send an enquiry. Equipment availability and delivery timing must be confirmed. The Korani lounge is opening soon.",
    category: "Bookings & Rates",
  },
  {
    id: "faq-location",
    question: "Where is DPS Gaming Hub located?",
    answer:
      "We are based near Korani Junction between Attingal and Kazhakkoottam in Thiruvananthapuram. Contact us about delivery; the lounge is not open for visits yet.",
    category: "Location & Access",
  },
  {
    id: "faq-near-attingal",
    question: "Is there a PS5 Gaming Lounge & Rental hub near Attingal?",
    answer:
      "DPS Gaming Hub offers PS5 and TV rental enquiries in Attingal and nearby areas. The planned Korani lounge is opening soon.",
    category: "Location & Access",
  },
  {
    id: "faq-near-technopark",
    question: "Is DPS Gaming Hub accessible from Technopark Kazhakkoottam?",
    answer:
      "Ask about doorstep PS5 and Smart TV rental delivery around Kazhakkoottam and Kariavattom. The lounge is not yet open.",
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
      "The planned Korani lounge is not open for visits yet.",
    category: "Location & Access",
  },
  {
    id: "faq-tournaments",
    question: "Do you host esports gaming tournaments in Kerala?",
    answer:
      "Tournaments are planned for the future gaming lounge. Contact us for launch updates.",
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
    question: "Can I rent both a PS5 and a 43\" Smart TV together?",
    answer:
      "Yes! We offer a PS5 + 43\" Smart TV combo rental package starting at ₹2,299/day, perfect for gaming events, weddings, and birthday parties. Confirm game choices and availability when enquiring.",
    category: "TV Rental",
  },
];
