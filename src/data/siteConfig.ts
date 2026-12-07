export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  companyName: string;
  companyNameTagline: string;
  operationalBase: string;
  streetAddress: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappPrefill: string;
  googleMapsUrl: string;
  businessHours: string;
}

export interface HeroContent {
  locationBadge: string;
  headline: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  imageAlt: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  lead: string;
  body: string;
  visionTitle: string;
  visionText: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  pillars: AboutPillar[];
}

export interface PresenceCard {
  label: string;
  value: string;
  description: string;
}

export interface PresenceContent {
  eyebrow: string;
  title: string;
  description: string;
  cards: PresenceCard[];
}

export const siteConfig = {
  metadata: {
    title: "R.B. Global Exim | Agro & FMCG Import & Export — Jodhpur, Rajasthan, India",
    description:
      "R.B. Global Exim is an Import & Export company headquartered in Jodhpur, Rajasthan, India, engaged in trading, sourcing, procurement, Pan-India distribution, and global trade of Agricultural (Agro) and FMCG products.",
  },
  contact: {
    companyName: "R.B. Global Exim",
    companyNameTagline: "Agro & FMCG Import & Export",
    operationalBase: "Jodhpur, Rajasthan, India",
    streetAddress:
      "E-78/79, Near Barkatulla Khan Stadium, Shastri Nagar, Jodhpur, Rajasthan",
    email: "bharatgehlot3900@gmail.com",
    phone: "+91 99503 49090",
    phoneHref: "+919950349090",
    whatsappNumber: "919950349090",
    whatsappDisplay: "+91 99503 49090",
    whatsappPrefill:
      "Hello R.B. Global Exim, I would like to discuss an Agro or FMCG B2B trade enquiry.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=E-78%2F79%2C+Near+Barkatulla+Khan+Stadium%2C+Shastri+Nagar%2C+Jodhpur%2C+Rajasthan",
    businessHours: "Monday – Saturday | 09:30 AM – 06:30 PM IST",
  } satisfies ContactInfo,
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Operations", href: "#operations" },
    { label: "Supply Chain", href: "#supply-chain" },
    { label: "Presence", href: "#presence" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
  hero: {
    locationBadge: "Headquartered in Jodhpur, Rajasthan, India",
    headline: "Connecting Quality Products to Global Markets",
    subheading:
      "R.B. Global Exim — Reliable Sourcing, Procurement, Pan-India Distribution & International Import-Export of Agricultural (Agro) and FMCG Products.",
    primaryCta: "Explore Our Products",
    secondaryCta: "Contact Our Team",
    image: "/images/hero-paddy.png",
    imageAlt:
      "Golden-hour agricultural rice fields representing India's agro export supply",
  } satisfies HeroContent,
  about: {
    eyebrow: "About R.B. Global Exim",
    title: "Headquartered in Jodhpur, Connecting Indian Agro & FMCG Trade Worldwide",
    lead: "R.B. Global Exim is an Import & Export company headquartered in Jodhpur, Rajasthan, India, engaged in the trading, sourcing, procurement, domestic distribution, import, and export of Agricultural (Agro) and FMCG products.",
    body: "We focus on building a strong presence across domestic and international markets by supplying quality products, maintaining dependable supply chains, offering competitive pricing, and developing long-term relationships with farmers, manufacturers, rice mills, processors, wholesalers, distributors, retailers, and global buyers.",
    visionTitle: "Company Vision",
    visionText:
      "R.B. Global Exim aims to become a trusted name in the global trading industry by connecting Indian agricultural and consumer products with international markets—built on transparent relationships, reliable sourcing, and sustained contribution to India's Agro and FMCG trade.",
    primaryImage: "/images/about-mill.png",
    primaryImageAlt:
      "Modern rice milling and agro-grain sorting facility with export sacks",
    secondaryImage: "/images/shipping-export.png",
    secondaryImageAlt:
      "Palletized export bulk bags staged inside a commercial logistics warehouse",
    pillars: [
      {
        title: "Agro Products Business",
        description:
          "Sourcing rice, wheat, pulses, grains, spices, oilseeds, edible oils, and agro-based food products from farmers, mills, processors, and authorized partners.",
      },
      {
        title: "FMCG Products Business",
        description:
          "Trading, sourcing, supply, import, and export of everyday food and non-food consumer goods for domestic and international demand.",
      },
      {
        title: "Pan-India Distribution",
        description:
          "Supplying wholesalers, distributors, retailers, bulk buyers, traders, and institutional customers across regions of India.",
      },
      {
        title: "International Import & Export",
        description:
          "Exporting Indian Agro and FMCG goods worldwide while exploring demand-driven imports with global trading partners.",
      },
      {
        title: "Quality Standards & Pricing",
        description:
          "Consistent product quality focus paired with market-competitive pricing and transparent trade terms.",
      },
      {
        title: "Long-Term Trade Partnerships",
        description:
          "Developing enduring relationships with suppliers, manufacturers, distributors, overseas buyers, and export-import houses.",
      },
    ],
  } satisfies AboutContent,
  presence: {
    eyebrow: "Global & Domestic Presence",
    title: "From Jodhpur Headquarters to Pan-India & International Markets",
    description:
      "Headquartered in Jodhpur, Rajasthan, India, R.B. Global Exim operates with a Pan-India distribution approach while expanding international import-export corridors worldwide.",
    cards: [
      {
        label: "Headquarters",
        value: "Jodhpur, Rajasthan, India",
        description:
          "Central corporate headquarters coordinating Agro and FMCG sourcing, supplier partnerships, and trade execution.",
      },
      {
        label: "Domestic Market",
        value: "Pan-India Distribution",
        description:
          "Serving wholesalers, distributors, retailers, bulk buyers, traders, and institutional customers across Indian states.",
      },
      {
        label: "International Market",
        value: "Global Trade Opportunities",
        description:
          "Connecting with overseas buyers, importers, exporters, distributors, and international trading companies worldwide.",
      },
    ],
  } satisfies PresenceContent,
  enquiry: {
    eyebrow: "Business Enquiry",
    title: "Request a Commercial Quote or Trade Discussion",
    description:
      "Share your required Agro or FMCG product category, volume, and destination details. Our trade desk in Jodhpur responds promptly to domestic, wholesale, import, and export enquiries.",
    enquiryTypes: ["Domestic", "Import", "Export", "Wholesale"] as const,
    customOption: "Multiple / Custom Bulk Agro & FMCG Requirement",
  },
  footer: {
    summary:
      "R.B. Global Exim — Connecting Quality Products to Global Markets. Headquartered in Jodhpur, Rajasthan, India, engaged in Agro and FMCG sourcing, Pan-India distribution, and international import-export.",
    copyrightYear: "2026",
    privacyPolicyTitle: "Privacy & Trade Data Notice",
    privacyPolicyParagraphs: [
      "This corporate website is operated by R.B. Global Exim, headquartered in Jodhpur, Rajasthan, India, to present our Agro and FMCG product portfolio, business operations, and commercial enquiry channels.",
      "Information submitted through the Business Enquiry form—such as your name, company name, email address, phone number, country, and product requirements—is used solely to respond to your B2B procurement or trade enquiry.",
      "We do not sell, rent, or distribute enquiry contact details to unrelated third parties.",
    ],
  },
};
