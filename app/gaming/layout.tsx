import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "PS5 Games Library & Hardware Specs | 50+ Titles | DPS Gaming Hub",
  description:
    "Explore 50+ PlayStation 5 games including EA SPORTS FC 24, Tekken 8, GTA V, Spider-Man 2, and God of War Ragnarök on Ultra High-Definition displays & DualSense Edge controllers.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/gaming`,
  },
  openGraph: {
    title: "PS5 Games Library & Hardware Specs | 50+ Titles | DPS Gaming Hub",
    description:
      "Explore 50+ PlayStation 5 games on Ultra High-Definition displays & DualSense Edge controllers at DPS Gaming Hub Korani.",
    url: `${SITE_CONFIG.url}/gaming`,
    type: "website",
  },
};

export default function GamingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
