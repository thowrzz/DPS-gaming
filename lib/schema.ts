import { SITE_CONFIG } from "@/constants/site";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.url}/#localbusiness`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo-circle.jpg`,
    image: `${SITE_CONFIG.url}/hero-bg.png`,
    description: SITE_CONFIG.metaDescription,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.location.streetAddress,
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.state,
      postalCode: SITE_CONFIG.location.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.location.geoCoordinates.latitude,
      longitude: SITE_CONFIG.location.geoCoordinates.longitude,
    },
    hasMap: SITE_CONFIG.location.googleMapsUrl,
    sameAs: [
      SITE_CONFIG.contact.instagramUrl,
      SITE_CONFIG.contact.facebookUrl,
      SITE_CONFIG.contact.twitterUrl,
      SITE_CONFIG.contact.youtubeUrl,
      SITE_CONFIG.contact.linkedinUrl,
    ],
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.parentCompany,
      url: SITE_CONFIG.parentCompanyUrl,
    },
  };
}


export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item.startsWith("http") ? item.item : `${SITE_CONFIG.url}${item.item}`,
    })),
  };
}

export function getRentalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/#rentalservice`,
    name: "PS5 and Smart TV rentals in Trivandrum",
    serviceType: "Gaming and television equipment rental",
    provider: { "@id": `${SITE_CONFIG.url}/#localbusiness` },
    areaServed: { "@type": "AdministrativeArea", name: "Thiruvananthapuram District, Kerala, India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Gaming and TV rentals",
      itemListElement: [
        { "@type": "Offer", url: `${SITE_CONFIG.url}/rentals`, itemOffered: { "@type": "Service", name: "PS5 console rental" } },
        { "@type": "Offer", url: `${SITE_CONFIG.url}/tv-rental`, itemOffered: { "@type": "Service", name: "43-inch Smart TV rental" } },
        { "@type": "Offer", url: `${SITE_CONFIG.url}/rentals`, itemOffered: { "@type": "Service", name: "PS5 and Smart TV combo rental" } },
      ],
    },
  };
}
