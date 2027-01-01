import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { BadgeTag } from "@/components/ui/BadgeTag";

const guides = [
  { heading: "Exhibitions & product demos", copy: "A compact 43-inch screen for a trade show booth, laptop demo or presentation. Check inputs, stand placement and delivery.", href: "/tv-rental-for-exhibitions-trivandrum" },
  { heading: "Birthday & house parties", copy: "Choose a PS5-only or PS5 and TV combo for your own venue. Confirm games, players and the available equipment.", href: "/ps5-party-rental-trivandrum" },
  { heading: "Compare rental options", copy: "See the published starting rates, TV multi-day plans and what to confirm before arranging delivery.", href: "/pricing" },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-28 bg-[#0B1220] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <BadgeTag variant="glow">Rental Planning</BadgeTag>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Plan Your <span className="text-gradient-blue">Rental Setup.</span></h2>
          <p className="text-[#CBD5E1]">Choose equipment for your home, party or event venue in Thiruvananthapuram.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guides.map(item => (
            <GlassCard key={item.href} glow className="space-y-4">
              <h3 className="text-xl font-bold">{item.heading}</h3>
              <p className="text-[#CBD5E1] text-sm leading-relaxed">{item.copy}</p>
              <Link href={item.href} className="text-[#38BDF8] text-sm font-semibold hover:underline">Explore options →</Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
