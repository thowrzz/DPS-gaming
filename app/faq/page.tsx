import React from "react";
import { FAQSection } from "@/components/sections/FAQSection";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SchemaScript } from "@/components/common/SchemaScript";
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema";
import { FAQS_LIST } from "@/constants/faqs";
import { SITE_CONFIG } from "@/constants/site";

export const metadata = {
  title: "PS5 and TV Rental FAQs in Trivandrum",
  description:
    "Got questions about PS5 gaming rates, 43\" Smart TV rentals, delivery near Attingal and Kazhakkoottam, and game availability? Read our comprehensive FAQ.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
  openGraph: {
    title: "PS5 and TV Rental FAQs in Trivandrum",
    description:
      "Got questions about PS5 gaming rates, 43\" Smart TV rentals, delivery near Attingal and Kazhakkoottam, and game availability? Read our comprehensive FAQ.",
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
        <h1 className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-4xl sm:text-5xl font-black">PS5 and TV Rental FAQs</h1>
        <FAQSection />
        <BookingCTA />
      </div>
    </>
  );
}
