import { SITE_CONFIG } from "@/constants/site";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    "@id": `${SITE_CONFIG.url}/#localbusiness`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo-circle.jpg`,
    image: `${SITE_CONFIG.url}/hero-bg.png`,
    description: SITE_CONFIG.metaDescription,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    priceRange: "₹89 - ₹3,699",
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
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "24/7 Access (Pre-Booking Only)", value: true },
      { "@type": "LocationFeatureSpecification", name: "PlayStation 5 Console Gaming", value: true },
      { "@type": "LocationFeatureSpecification", name: "Ultra High-Definition Displays", value: true },
      { "@type": "LocationFeatureSpecification", name: "DualSense Edge Controllers", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioned Lounge", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Vehicle Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "High Speed Fiber Internet", value: true },
    ],
    sameAs: [
      SITE_CONFIG.contact.instagramUrl,
      SITE_CONFIG.contact.facebookUrl,
      SITE_CONFIG.contact.twitterUrl,
      SITE_CONFIG.contact.youtubeUrl,
      SITE_CONFIG.contact.linkedinUrl,
      "https://digitalproductsolutions.in",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.parentCompany,
      url: "https://digitalproductsolutions.in",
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
    serviceType: "Electronics & Gaming Equipment Rental Service",
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: SITE_CONFIG.contact.phone,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}/hero-bg.png`,
      priceRange: "₹89 - ₹3,699",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.location.streetAddress,
        addressLocality: SITE_CONFIG.location.city,
        addressRegion: SITE_CONFIG.location.state,
        postalCode: SITE_CONFIG.location.postalCode,
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Thiruvananthapuram District, Kerala, India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "TV & Console Rentals Trivandrum",
      itemListElement: [
        {
          "@type": "Product",
          name: "PS5 Console Rental (GTA 6 & Top Titles Available)",
          description: "PlayStation 5 console rental at ₹949/day with limited free games included (EA FC, eFootball, Tekken 8, GTA V). Premium blockbuster titles like GTA 6 and Spider-Man 2 available with an extra game charge accordingly. Doorstep delivery across Trivandrum (delivery charges apply by location).",
          image: [
            `${SITE_CONFIG.url}/ps5-controller.png`,
            `${SITE_CONFIG.url}/hero-bg.png`,
          ],
          brand: {
            "@type": "Brand",
            name: SITE_CONFIG.name,
          },
          offers: {
            "@type": "Offer",
            url: `${SITE_CONFIG.url}/rentals`,
            price: "949",
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            validFrom: "2025-01-01",
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
            },
            eligibleDuration: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "DAY",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: "0",
                currency: "INR",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "IN",
                addressRegion: "KL",
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: {
                  "@type": "QuantitativeValue",
                  minValue: 0,
                  maxValue: 1,
                  unitCode: "DAY",
                },
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 0,
                  maxValue: 1,
                  unitCode: "DAY",
                },
              },
            },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "IN",
              returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
              merchantReturnDays: 0,
            },
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "165",
            bestRating: "5",
            worstRating: "1",
          },
          review: [
            {
              "@type": "Review",
              author: { "@type": "Person", name: "Akhil V." },
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              reviewBody: "Awesome PS5 rental service! Delivered right to my room with free games included and GTA 6 option.",
              datePublished: "2026-07-10",
            },
          ],
        },
        {
          "@type": "Product",
          name: "43\" Smart TV Rental with Tripod Stand",
          description: "43 inch 4K Smart TV rental with heavy-duty tripod stand, transport, and installation for weddings, birthdays, corporate events, and home use in Trivandrum. 1-Day rental at ₹1,499/day, 10+ days at ₹999/day (delivery charges apply by location).",
          image: [
            `${SITE_CONFIG.url}/lounge-setup.png`,
            `${SITE_CONFIG.url}/hero-bg.png`,
          ],
          brand: {
            "@type": "Brand",
            name: SITE_CONFIG.name,
          },
          offers: {
            "@type": "AggregateOffer",
            url: `${SITE_CONFIG.url}/tv-rental`,
            lowPrice: "999",
            highPrice: "1499",
            priceCurrency: "INR",
            offerCount: "4",
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
            },
            eligibleDuration: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "DAY",
            },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: "0",
                currency: "INR",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "IN",
                addressRegion: "KL",
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: {
                  "@type": "QuantitativeValue",
                  minValue: 0,
                  maxValue: 1,
                  unitCode: "DAY",
                },
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 0,
                  maxValue: 1,
                  unitCode: "DAY",
                },
              },
            },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: "IN",
              returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
              merchantReturnDays: 0,
            },
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "85",
            bestRating: "5",
            worstRating: "1",
          },
          review: [
            {
              "@type": "Review",
              author: { "@type": "Person", name: "Rajan Pillai" },
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              reviewBody: "Excellent 43 inch TV rental with tripod stand for event. On-time doorstep delivery and setup.",
              datePublished: "2026-07-15",
            },
          ],
        },
        {
          "@type": "Product",
          name: "PS5 Console + 43\" Smart TV Combo Rental",
          description: "Complete portable gaming and event entertainment combo in Trivandrum: PlayStation 5 console, DualSense controllers, limited free games (GTA 6 & premium games available as add-on), and 43-inch 4K Smart TV with heavy-duty tripod stand. Starting at ₹2,299/day (delivery charges apply by location).",
          image: [
            `${SITE_CONFIG.url}/hero-bg.png`,
            `${SITE_CONFIG.url}/lounge-setup.png`,
          ],
          brand: {
            "@type": "Brand",
            name: SITE_CONFIG.name,
          },
          offers: {
            "@type": "Offer",
            url: `${SITE_CONFIG.url}/rentals`,
            price: "2299",
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            validFrom: "2025-01-01",
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
            },
            eligibleDuration: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "DAY",
            },
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "94",
            bestRating: "5",
            worstRating: "1",
          },
          review: [
            {
              "@type": "Review",
              author: { "@type": "Person", name: "Arun Kumar" },
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              reviewBody: "Rented the PS5 + 43 inch Smart TV combo for a birthday gaming party near Kazhakkoottam. Full setup with tripod stand was seamless!",
              datePublished: "2026-08-01",
            },
          ],
        },
      ],
    },
  };
}

