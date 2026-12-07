export interface RiceProduct {
  id: string;
  name: string;
  category: "Basmati" | "Non-Basmati";
  shortTag: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  enquiryValue: string;
  badge: string;
  summary: string;
  items: string[];
  sourcingNote: string;
}

export const riceProducts: RiceProduct[] = [
  {
    id: "basmati-rice",
    name: "Basmati Rice",
    category: "Basmati",
    shortTag: "Aromatic Long-Grain",
    description:
      "Classic aromatic long-grain Basmati sourced from trusted rice mills and authorized partners for domestic wholesale and international trade.",
    image: "/images/rice-basmati.png",
    imageAlt: "Long-grain aromatic white Basmati rice in a wooden scoop on linen",
  },
  {
    id: "traditional-basmati-rice",
    name: "Traditional Basmati Rice",
    category: "Basmati",
    shortTag: "Heritage Aroma",
    description:
      "Slender, naturally fragrant traditional Basmati suited for culinary buyers, specialty retail chains, and wholesale distributors.",
    image: "/images/rice-traditional-basmati.png",
    imageAlt: "Traditional Basmati rice grains in a dark ceramic bowl on stone",
  },
  {
    id: "1121-basmati-rice",
    name: "1121 Basmati Rice",
    category: "Basmati",
    shortTag: "Extra-Long Grain",
    description:
      "Widely demanded extra-long slender 1121 Basmati variety procured for bulk export consignments, institutional supply, and retail packaging.",
    image: "/images/rice-1121-basmati.png",
    imageAlt: "Extra-long slender 1121 Basmati rice grains on dark slate",
  },
  {
    id: "steam-basmati-rice",
    name: "Steam Basmati Rice",
    category: "Basmati",
    shortTag: "Steam Processed",
    description:
      "Clean, steam-processed Basmati grains offering uniform appearance and dependable bulk availability for wholesale and export buyers.",
    image: "/images/rice-steam-basmati.png",
    imageAlt: "Ivory-white Steam Basmati rice grains pouring from a burlap scoop",
  },
  {
    id: "sella-basmati-rice",
    name: "Sella Basmati Rice",
    category: "Basmati",
    shortTag: "Parboiled Basmati",
    description:
      "Golden-cream and creamy Sella Basmati processed for firm grain integrity, tailored for bulk foodservice and international import partners.",
    image: "/images/rice-sella-basmati.png",
    imageAlt: "Golden-cream Sella Basmati rice grains in a dark teak wooden dish",
  },
  {
    id: "non-basmati-rice",
    name: "Non-Basmati Rice",
    category: "Non-Basmati",
    shortTag: "Commercial Staple",
    description:
      "Consistent commercial-grade Non-Basmati rice procured directly from partner mills and processors for large-volume domestic distribution and trade.",
    image: "/images/rice-non-basmati.png",
    imageAlt: "Polished white Non-Basmati rice grains in a stoneware sample bowl",
  },
  {
    id: "raw-rice",
    name: "Raw Rice",
    category: "Non-Basmati",
    shortTag: "Milled White Grain",
    description:
      "Crisp milled raw white rice sourced in bulk quantities for regional wholesalers, retail chains, and food processing enterprises.",
    image: "/images/rice-raw-rice.png",
    imageAlt: "Crisp white Raw Rice grains in a trade inspection tray",
  },
  {
    id: "parboiled-rice",
    name: "Parboiled Rice",
    category: "Non-Basmati",
    shortTag: "Firm Grain Profile",
    description:
      "Firm, resilient parboiled rice prepared for institutional catering, bulk wholesale distribution, and global commodity buyers.",
    image: "/images/rice-parboiled-rice.png",
    imageAlt: "Golden-amber Parboiled Rice grains in a ceramic dish on cream cloth",
  },
];

export const broaderPortfolioCategories: PortfolioCategory[] = [
  {
    id: "agro-commodities",
    title: "Expanded Agro Products Business",
    enquiryValue: "Agro Products (Wheat, Pulses, Grains, Spices, Oilseeds & Edible Oils)",
    badge: "Agricultural Commodities",
    summary:
      "Beyond our core rice varieties, R.B. Global Exim trades and procures a broad basket of agricultural commodities directly from farmers, manufacturers, processors, and authorized trading partners.",
    items: [
      "Wheat & Food Grains",
      "Pulses & Lentils",
      "Whole & Ground Spices",
      "Oilseeds",
      "Edible Oils",
      "Agro-Based Food Products",
    ],
    sourcingNote:
      "Sourced from verified farmers, mills, processors, and authorized partners.",
  },
  {
    id: "fmcg-products",
    title: "FMCG Products Business",
    enquiryValue: "FMCG Products (Food & Non-Food Consumer Goods)",
    badge: "Fast-Moving Consumer Goods",
    summary:
      "Engaged in the trading, sourcing, supply, import, and export of everyday food and non-food consumer products tailored to growing domestic and international retail demand.",
    items: [
      "Packaged Food Consumer Goods",
      "Everyday Non-Food Consumer Goods",
      "Retail & Wholesale Bulk Supply",
      "Institutional & Distributor Orders",
      "Domestic Pan-India Supply",
      "Export & Demand-Based Import",
    ],
    sourcingNote:
      "Structured for wholesalers, retail chains, distributors, and overseas importers.",
  },
];
