import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Book PS5 Lounge Station | 24/7 Pre-Booking | DPS Gaming Hub",
  description:
    "Reserve your 24/7 PS5 gaming station at DPS Gaming Hub Korani (between Attingal and Kazhakkoottam). Instant WhatsApp confirmation with student passes starting at ₹89/hr.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/book`,
  },
  openGraph: {
    title: "Book PS5 Lounge Station | 24/7 Pre-Booking | DPS Gaming Hub",
    description:
      "Reserve your 24/7 PS5 gaming station at DPS Gaming Hub Korani (between Attingal and Kazhakkoottam). Instant WhatsApp confirmation.",
    url: `${SITE_CONFIG.url}/book`,
    type: "website",
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
