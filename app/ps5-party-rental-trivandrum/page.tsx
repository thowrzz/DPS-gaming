import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { RentalIntentPage } from "@/components/sections/RentalIntentPage";

export const metadata: Metadata = {
 title: "PS5 Party Rental Trivandrum | Birthday & Home Gaming Setup",
 description: "Enquire about PS5 console rental or a PS5 plus 43-inch TV combo for a birthday party or home gathering. Confirm games, controllers, dates and delivery.",
 alternates: { canonical: `${SITE_CONFIG.url}/ps5-party-rental-trivandrum` },
 openGraph: { title: "PS5 Party Rental Trivandrum | Birthday & Home Gaming Setup", description: "Enquire about PS5 console rental or a PS5 plus 43-inch TV combo for a birthday party or home gathering. Confirm games, controllers, dates and delivery.", url: `${SITE_CONFIG.url}/ps5-party-rental-trivandrum`, type: "website" },
};

export default function Page() {
 return <RentalIntentPage {...{"slug": "ps5-party-rental-trivandrum", "heading": "PS5 Rental for Birthday Parties & House Parties in Trivandrum", "introduction": "Host a gaming evening or birthday party at your own venue in Trivandrum. Choose a PS5 console rental for an existing compatible TV, or ask about a PS5 and 43-inch Smart TV combo with tripod stand.", "sections": [{"heading": "Choose console only or combo", "body": "If your venue already has a compatible HDMI TV, ask about a console-only rental. If no display is available, the console and TV combination is the option to discuss. Confirm what cables and controllers are supplied."}, {"heading": "Plan games around your guests", "body": "Choose games according to age, local multiplayer support and player count. Availability and any premium game charges must be confirmed before booking. Confirm if internet access or a game account is required."}, {"heading": "Organise turns and a safe setup", "body": "For a group, plan short rounds and rotate players. Set the TV on a level indoor surface with space around the stand, keep food and drinks away from controllers and route cables clear of walkways."}, {"heading": "Check timing and total rental charge", "body": "Share event address, date, preferred setup time, number of participants, equipment choice and pickup time. Ask for the current rental quote and delivery/pickup charges. This is equipment rental at your venue, not a lounge or party-hall reservation."}], "equipmentLink": "/rentals", "equipmentLabel": "Explore PS5 & combo rentals", "type": "combo", "message": "Hello DPS Gaming Hub! I need PS5 rental for a birthday or house party in Trivandrum. Please confirm equipment, controller count, games, availability and total cost including delivery and pickup."}} />;
}
