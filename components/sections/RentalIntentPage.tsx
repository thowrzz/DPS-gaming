import Link from "next/link";
import { BadgeTag } from "@/components/ui/BadgeTag";
import { GlassCard } from "@/components/ui/GlassCard";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { SITE_CONFIG } from "@/constants/site";
import { SchemaScript } from "@/components/common/SchemaScript";
import { getBreadcrumbSchema } from "@/lib/schema";

type Props = { slug: string; heading: string; introduction: string; sections: { heading: string; body: string }[]; equipmentLink: string; equipmentLabel: string; type: "tv" | "combo"; message: string };

export function RentalIntentPage({ slug, heading, introduction, sections, equipmentLink, equipmentLabel, type, message }: Props) {
  const whatsapp = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <div className="pt-10 sm:pt-14 pb-20 bg-[#030712] space-y-16">
      <SchemaScript schemaData={getBreadcrumbSchema([{name: "Home", item: "/"},{name: heading, item: `/${slug}`}])} />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <BadgeTag variant="glow">Thiruvananthapuram • Rental by enquiry</BadgeTag>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">{heading}</h1>
        <p className="max-w-3xl mx-auto text-[#CBD5E1] text-base sm:text-lg leading-relaxed">{introduction}</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#2563EB] rounded-xl text-white font-semibold">Ask for a quote on WhatsApp</a>
          <Link href={`/book?type=${type}`} className="px-6 py-3 bg-[#0B132B] border border-[#38BDF8]/50 rounded-xl font-semibold">Rental calculator</Link>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map(section=>(
          <GlassCard glow key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold">{section.heading}</h2>
            <p className="text-[#CBD5E1] leading-relaxed">{section.body}</p>
          </GlassCard>
        ))}
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <h2 className="text-2xl font-bold">Check rental availability</h2>
        <p className="text-[#CBD5E1]">Based in Korani. Delivery and pickup across Thiruvananthapuram, Attingal, Varkala and Kazhakkoottam by arrangement. Confirm availability, charges and equipment before making a booking.</p>
        <div className="flex flex-wrap justify-center gap-5 text-[#38BDF8] font-medium">
          <Link href={equipmentLink} className="hover:underline">{equipmentLabel}</Link>
          <Link href="/pricing" className="hover:underline">Rental prices</Link>
          <Link href="/contact" className="hover:underline">Contact us</Link>
        </div>
      </section>
      <BookingCTA />
    </div>
  );
}
