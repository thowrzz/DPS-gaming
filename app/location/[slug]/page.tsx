import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { LOCAL_PAGES } from "@/constants/locations";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { SchemaScript } from "@/components/common/SchemaScript";
import { getLocalBusinessSchema, getBreadcrumbSchema, getRentalServiceSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/constants/site";
import { MapPin, CheckCircle2, Navigation, Gamepad2, ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return Object.values(LOCAL_PAGES).map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const pageData = Object.values(LOCAL_PAGES).find((p) => p.slug === resolvedParams.slug);

  if (!pageData) {
    return {
      title: "Location Not Found",
    };
  }

  const title = `PS5 & TV Rentals in ${pageData.cityName} | Doorstep Rental Enquiries`;
  const description = `Enquire about PS5, 43-inch Smart TV and combo rentals in ${pageData.cityName}. Confirm delivery, availability and price with DPS Gaming Hub.`;
  return {
    title,
    description,
    keywords: pageData.keywords.filter((keyword) => !/lounge/i.test(keyword)),
    alternates: {
      canonical: `${SITE_CONFIG.url}/location/${pageData.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.url}/location/${pageData.slug}`,
      type: "website",
    },
  };
}

export default async function LocalSEOPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const pageData = Object.values(LOCAL_PAGES).find((p) => p.slug === resolvedParams.slug);

  if (!pageData) {
    notFound();
  }

  const localSchema = getLocalBusinessSchema();
  const rentalSchema = getRentalServiceSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Locations", item: "/contact" },
    { name: pageData.cityName, item: `/location/${pageData.slug}` },
  ]);

  return (
    <>
      <SchemaScript schemaData={localSchema} />
      <SchemaScript schemaData={rentalSchema} />
      <SchemaScript schemaData={breadcrumbSchema} />

      <div className="pt-10 sm:pt-14 pb-20 bg-[#030712] space-y-20">
        {/* Local Page Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <BadgeTag variant="glow" icon={<MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />}>
            Doorstep Rental Enquiries • {pageData.cityName}
          </BadgeTag>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            PS5 &amp; TV Rentals in {pageData.cityName}
          </h1>
          <p className="text-[#CBD5E1] text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Enquire about PS5 console, 43-inch Smart TV and combo rentals for home gaming and events in {pageData.cityName}. Confirm availability, delivery charges and dates. Korani lounge opening soon.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book?type=ps5">
              <MagneticButton variant="primary" size="lg">
                <Gamepad2 className="w-5 h-5" />
                Enquire about PS5 Rental
              </MagneticButton>
            </Link>
            <a href="#location-details">
              <MagneticButton variant="secondary" size="lg">
                Check Rental Service Area
              </MagneticButton>
            </a>
          </div>
        </section>

        {/* Story & Distance Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <GlassCard glow className="p-8 sm:p-12 space-y-8 bg-[#0B1220]/90">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-xs uppercase font-bold text-[#38BDF8] tracking-widest block">Local Rental Service</span>
                <h2 className="text-2xl font-extrabold text-white mt-1">Delivery enquiries in {pageData.cityName}</h2>
              </div>
              <BadgeTag variant="glow">Delivery by arrangement</BadgeTag>
            </div>

            <div className="prose prose-invert max-w-none text-[#CBD5E1] text-sm sm:text-base leading-relaxed space-y-4">
              <p>For a rental near {pageData.landmarks.slice(0, 3).join(", ")}, tell us your venue, dates and equipment requirements. We can confirm delivery and pickup arrangements before booking.</p><p>Compare our <Link href="/rentals" className="text-[#38BDF8] underline">PS5 and combo rentals</Link> or <Link href="/tv-rental" className="text-[#38BDF8] underline">Smart TV rentals</Link> for events and home use.</p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">
                Key Highlights for {pageData.cityName} Gamers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["PS5 console rental enquiries","43-inch Smart TV rental enquiries","PS5 and TV combo rental enquiries","Confirm availability, rental duration and delivery charges"].map((highlight) => (
                  <div key={highlight} className="flex items-center gap-3 text-xs sm:text-sm text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Nearby Landmarks */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <BadgeTag variant="outline">Landmarks & Connectivity</BadgeTag>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-2">Nearby Areas & Landmarks</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {pageData.landmarks.map((landmark) => (
              <GlassCard key={landmark} className="p-4 text-center space-y-2">
                <Navigation className="w-5 h-5 text-[#38BDF8] mx-auto" />
                <span className="text-xs font-bold text-white block">{landmark}</span>
                <span className="text-[10px] text-[#94A3B8]">Include in delivery enquiry</span>
              </GlassCard>
            ))}
          </div>
        </section>

        <div id="location-details">
          <LocationMapSection />
        </div>

        <BookingCTA />
      </div>
    </>
  );
}
