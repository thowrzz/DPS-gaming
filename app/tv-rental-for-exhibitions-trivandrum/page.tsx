import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { RentalIntentPage } from "@/components/sections/RentalIntentPage";

export const metadata: Metadata = {
 title: "TV Rental for Exhibitions & Corporate Events Trivandrum",
 description: "Enquire about a 43-inch Smart TV with tripod stand for Technopark demos, indoor product exhibitions and small meeting rooms. Confirm setup, venue and pickup.",
 alternates: { canonical: `${SITE_CONFIG.url}/tv-rental-for-exhibitions-trivandrum` },
 openGraph: { title: "TV Rental for Exhibitions & Corporate Events Trivandrum", description: "Enquire about a 43-inch Smart TV with tripod stand for Technopark demos, indoor product exhibitions and small meeting rooms. Confirm setup, venue and pickup.", url: `${SITE_CONFIG.url}/tv-rental-for-exhibitions-trivandrum`, type: "website" },
};

export default function Page() {
 return <RentalIntentPage {...{"slug": "tv-rental-for-exhibitions-trivandrum", "heading": "43-inch TV Rental for Exhibitions & Corporate Demos in Trivandrum", "introduction": "A 43-inch Smart TV with tripod stand can provide a compact screen for an exhibition booth, product demonstration, reception desk or small meeting room. Choose TV-only rental; a PS5 console is not required.", "sections": [{"heading": "Exhibition stalls and product demos", "body": "Show a catalogue, slide deck or short product video on a screen close to visitors. Plan for the stand footprint, a stable power outlet and a cable route that does not obstruct foot traffic."}, {"heading": "Technopark and office meetings", "body": "For a small group viewing slides or a software demo, confirm the TV input and your laptop output. Bring the applicable HDMI adapter and test font size, audio and playback before the session."}, {"heading": "A TV is not an LED video wall", "body": "The 43-inch display is intended for nearby viewers and compact spaces. Large stages, distant audiences or direct outdoor sunlight may require different equipment from an appropriate AV provider."}, {"heading": "A complete quote for your dates", "body": "Share venue address, indoor placement, access restrictions, delivery date, setup time and pickup date. Ask for the current TV rental rate, delivery and pickup charges, stand and cable details, and whether your venue needs an invoice or documents."}], "equipmentLink": "/tv-rental", "equipmentLabel": "Explore TV-only rentals", "type": "tv", "message": "Hello DPS Gaming Hub! I need a 43-inch TV with stand for an exhibition or corporate demo in Trivandrum. Please confirm availability, inputs, delivery/setup/pickup and total quote for my venue and dates."}} />;
}
