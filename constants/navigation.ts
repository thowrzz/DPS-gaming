export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  priority?: "primary" | "secondary";
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", priority: "primary" },
  { label: "TV Rental", href: "/tv-rental", badge: "₹999", priority: "primary" },
  { label: "PS5 Rental", href: "/rentals", badge: "Rental", priority: "primary" },
  { label: "Games", href: "/gaming", priority: "primary" },
  { label: "Pricing", href: "/pricing", priority: "primary" },
  { label: "Book Now", href: "/book", badge: "Hot", priority: "primary" },
  { label: "FAQ", href: "/faq", priority: "primary" },
  { label: "Contact", href: "/contact", priority: "primary" },
  { label: "Blog", href: "/blog", priority: "secondary" },
  { label: "About", href: "/about", priority: "secondary" },
];



export const FOOTER_SECTIONS = [
  {
    title: "TV & Console Rentals",
    links: [
      { label: "PS5 Rental (From ₹949/day)", href: "/rentals" },
      { label: "43\" Smart TV (₹1,499 | 10+d: ₹999/day)", href: "/tv-rental" },
      { label: "Online Rental Booking Calculator", href: "/book" },
      { label: "PS5 Games (Free & Premium List)", href: "/gaming" },
      { label: "Wedding & Corporate Event TVs", href: "/tv-rental" },
    ],
  },
  {
    title: "Rental Planning",
    links: [
      { label: "Rental pricing", href: "/pricing" },
      { label: "TV for exhibitor demos", href: "/tv-rental-for-exhibitions-trivandrum" },
      { label: "PS5 birthday & house parties", href: "/ps5-party-rental-trivandrum" },
      { label: "Rental guides", href: "/blog" },
    ],
  },
  {
    title: "About & Enquiries",
    links: [
      { label: "Rental FAQs", href: "/faq" },
      { label: "About DPS Gaming Hub", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "TV Rental Locations",
    links: [
      { label: "TV Rental Attingal", href: "/tv-rental/attingal" },
      { label: "TV Rental Alamcode", href: "/tv-rental/alamcode" },
      { label: "TV Rental Mangalapuram", href: "/tv-rental/mangalapuram" },
      { label: "TV Rental Thonnakkal", href: "/tv-rental/thonnakkal" },
      { label: "TV Rental Pothencode", href: "/tv-rental/pothencode" },
      { label: "TV Rental Pallippuram", href: "/tv-rental/pallippuram" },
      { label: "TV Rental Murukkumpuzha", href: "/tv-rental/murukkumpuzha" },
      { label: "TV Rental Kaniyapuram", href: "/tv-rental/kaniyapuram" },
      { label: "TV Rental Kazhakkoottam", href: "/tv-rental/kazhakkoottam" },
      { label: "TV Rental Kariavattom", href: "/tv-rental/kariavattom" },
      { label: "TV Rental Sreekaryam", href: "/tv-rental/sreekaryam" },
      { label: "TV Rental Ulloor", href: "/tv-rental/ulloor" },
      { label: "TV Rental Chirayinkeezhu", href: "/tv-rental/chirayinkeezhu" },
      { label: "TV Rental Kadakkavoor", href: "/tv-rental/kadakkavoor" },
      { label: "TV Rental Varkala", href: "/tv-rental/varkala" },
      { label: "TV Rental Kallambalam", href: "/tv-rental/kallambalam" },
      { label: "TV Rental Kilimanoor", href: "/tv-rental/kilimanoor" },
      { label: "TV Rental Vamanapuram", href: "/tv-rental/vamanapuram" },
      { label: "TV Rental Kallara", href: "/tv-rental/kallara" },
      { label: "TV Rental Nedumangad", href: "/tv-rental/nedumangad" },
      { label: "TV Rental Vembayam", href: "/tv-rental/vembayam" },
      { label: "TV Rental Navaikulam", href: "/tv-rental/navaikulam" },
      { label: "TV Rental Parippally", href: "/tv-rental/parippally" },
      { label: "TV Rental Thiruvallam", href: "/tv-rental/thiruvallam" },
      { label: "TV Rental Thirumala", href: "/tv-rental/thirumala" },
    ],
  },
];


