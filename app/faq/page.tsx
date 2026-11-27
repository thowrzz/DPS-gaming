import React from "react";
import { FAQSection } from "@/components/sections/FAQSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SchemaScript } from "@/components/common/SchemaScript";
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema";
import { FAQS_LIST } from "@/constants/faqs";
import { SITE_CONFIG } from "@/constants/site";

export const metadata = {
  title: "Frequently Asked Questions | DPS Gaming Hub Korani",
  description:
    "Got questions about PS5 gaming rates, 43\" Smart TV rentals, location near Attingal & Kazhakkoottam, parking, or tournaments? Read our comprehensive FAQ.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
  openGraph: {
    title: "Frequently Asked Questions | DPS Gaming Hub Korani",
    description:
      "Got questions about PS5 gaming rates, 43\" Smart TV rentals, location near Attingal & Kazhakkoottam, parking, or tournaments? Read our comprehensive FAQ.",
    url: `${SITE_CONFIG.url}/faq`,
    type: "website",
  },
};

export default function FAQPage() {
  const faqSchema = getFAQSchema(FAQS_LIST);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "FAQ", item: "/faq" },
  ]);

  return (
    <>
      <SchemaScript schemaData={faqSchema} />
      <SchemaScript schemaData={breadcrumbSchema} />
      <div className="pt-8 sm:pt-12 pb-20 bg-[#030712] space-y-16">
        <FAQSection />
        <BookingCTA />
      </div>
    </>
  );
}
