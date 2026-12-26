import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "PS5 and TV Rental Booking Enquiries | Trivandrum",
  description:
    "Estimate PS5, TV or combo rental costs and send a WhatsApp enquiry for availability and delivery charges in Trivandrum.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/book`,
  },
  openGraph: {
    title: "PS5 and TV Rental Booking Enquiries | Trivandrum",
    description:
      "Estimate PS5, TV or combo rental costs and send a WhatsApp enquiry for availability and delivery charges in Trivandrum.",
    url: `${SITE_CONFIG.url}/book`,
    type: "website",
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
