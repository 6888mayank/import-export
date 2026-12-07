export type OperationIconName =
  | "wheat"
  | "boxes"
  | "truck"
  | "globe";

export type WhyChooseIconName =
  | "shield-check"
  | "badge-indian-rupee"
  | "route"
  | "package-check"
  | "map"
  | "handshake"
  | "users"
  | "ship";

export type SupplyChainIconName =
  | "factory"
  | "clipboard-check"
  | "search-check"
  | "package"
  | "truck"
  | "globe-2";

export interface BusinessOperation {
  number: string;
  title: string;
  description: string;
  highlight: string;
  icon: OperationIconName;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: WhyChooseIconName;
}

export interface SupplyChainStep {
  step: string;
  title: string;
  description: string;
  icon: SupplyChainIconName;
}

export const businessOperations: BusinessOperation[] = [
  {
    number: "01",
    title: "Agro Products Business",
    description:
      "Sourcing and trading rice, wheat, pulses, grains, spices, oilseeds, edible oils, and agro-based food products from farmers, mills, processors, and authorized partners.",
    highlight: "Direct Agro Procurement",
    icon: "wheat",
  },
  {
    number: "02",
    title: "FMCG Products Business",
    description:
      "Trading, sourcing, supply, import, and export of everyday food and non-food Fast-Moving Consumer Goods for domestic and global markets.",
    highlight: "Food & Non-Food FMCG",
    icon: "boxes",
  },
  {
    number: "03",
    title: "Domestic Trading & Distribution",
    description:
      "Pan-India supply of Agro and FMCG products to wholesalers, distributors, retailers, bulk buyers, traders, and institutional customers.",
    highlight: "Pan-India Network",
    icon: "truck",
  },
  {
    number: "04",
    title: "International Import & Export",
    description:
      "Exporting Indian agricultural and FMCG products globally while exploring imports based on market demand and commercial requirements.",
    highlight: "Global Trade Corridors",
    icon: "globe",
  },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    title: "Expanding Agro & FMCG Portfolio",
    description:
      "Continuously widening our agricultural and everyday consumer product offerings to serve diverse buyer needs.",
    icon: "package-check",
  },
  {
    title: "Strong Supplier & Mill Network",
    description:
      "Sourcing directly from farmers, manufacturers, rice mills, processors, and authorized domestic and international partners.",
    icon: "handshake",
  },
  {
    title: "Quality Standards & Reliability",
    description:
      "Consistent focus on product quality and dependable fulfilment across every wholesale and export order.",
    icon: "shield-check",
  },
  {
    title: "Competitive Market Pricing",
    description:
      "Streamlined procurement and commercial transparency designed to keep pricing competitive for bulk buyers.",
    icon: "badge-indian-rupee",
  },
  {
    title: "Logistics & Supply Chain Focus",
    description:
      "Strengthening end-to-end logistics, packaging coordination, and supply chain management from source to buyer.",
    icon: "route",
  },
  {
    title: "Pan-India Business Presence",
    description:
      "Serving wholesalers, distributors, retailers, and institutional customers across regions of India from Jodhpur.",
    icon: "map",
  },
  {
    title: "Long-Term Global Relationships",
    description:
      "Committed to transparent business partnerships with overseas buyers, importers, exporters, and trading companies.",
    icon: "users",
  },
  {
    title: "Sustainable Global Expansion",
    description:
      "Exploring new domestic and international trade opportunities to grow India's Agro and FMCG footprint worldwide.",
    icon: "ship",
  },
];

export const supplyChainSteps: SupplyChainStep[] = [
  {
    step: "01",
    title: "Farmers, Mills & Manufacturers",
    description: "Direct sourcing from agricultural producers, mills, and processors.",
    icon: "factory",
  },
  {
    step: "02",
    title: "Procurement",
    description: "Structured lot selection across Agro and FMCG lines.",
    icon: "clipboard-check",
  },
  {
    step: "03",
    title: "Quality Assessment",
    description: "Consistent trade inspection and supplier quality checks.",
    icon: "search-check",
  },
  {
    step: "04",
    title: "Packaging",
    description: "Bulk and commercial bagging suited for safe transit.",
    icon: "package",
  },
  {
    step: "05",
    title: "Transportation",
    description: "Reliable domestic and export logistics coordination.",
    icon: "truck",
  },
  {
    step: "06",
    title: "Domestic & International Buyers",
    description: "On-time delivery to wholesalers, retailers, and global importers.",
    icon: "globe-2",
  },
];
