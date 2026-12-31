import { assetPath } from "@/lib/assetPath";

export interface ProductItem {
  id: string;
  index: string;
  shortName: string;
  name: string;
  formula: string;
  grade: string;
  form: string;
  packaging: string;
  purityRange: string;
  appearance: string;
  summary: string;
  details: string;
  applications: string[];
  visualMode: "powder-dark" | "powder-brown" | "granules" | "powder-pink" | "solution";
  tintHex: string;
  rimAccent: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "mno2-powder",
    index: "01 / 05",
    shortName: "MnO₂ Powder",
    name: "Manganese Di-oxide (MnO₂) Powder",
    formula: "MnO₂",
    grade: "Industry Grade (55% – 84%)",
    form: "Fine Micronized Powder",
    packaging: "25 kg HDPE bags or customizable bulk sacks",
    purityRange: "55% – 84% MnO₂",
    appearance: "Deep charcoal-black clumpy mineral powder",
    summary:
      "Industrial manganese dioxide powder supplied with controlled particle sizing for battery cathodes, ceramic glazes, pigments, and chemical oxidation.",
    details:
      "Sourced from selected manganese ore and milled to strict mesh tolerances, delivering dependable reactivity for dry-cell batteries, KMnO₄ synthesis, glass decolorizing, and brick colorants.",
    applications: ["Battery Industry", "Glass & Ceramics", "Chemical Oxidation", "Water Filtration"],
    visualMode: "powder-dark",
    tintHex: "#202226",
    rimAccent: "#353940",
  },
  {
    id: "mno-powder",
    index: "02 / 05",
    shortName: "MnO Powder",
    name: "Manganese Oxide (MnO) Powder",
    formula: "MnO",
    grade: "Feed, Fertilizer & Chemical Grade (30% – 60% Mn)",
    form: "Roasted Fine Milled Powder",
    packaging: "20 kg / 25 kg bags or customizable bulk packaging",
    purityRange: "30% – 60% Mn",
    appearance: "Dark earthy roasted umber-brown powder",
    summary:
      "Produced in Central India's largest 50MT rotary kiln, delivering bioavailable manganese for animal feed premixes, fertilizers, and industrial ceramics.",
    details:
      "Manufactured via high-temperature reduction roasting and certified under FAMI-QS and NON-GMO standards for safe trace-mineral nutrition in poultry, livestock, and crop formulations.",
    applications: ["Animal Nutrition", "Agriculture & Fertilizers", "Ceramics", "Metallurgy"],
    visualMode: "powder-brown",
    tintHex: "#4B3323",
    rimAccent: "#6A4A35",
  },
  {
    id: "mno2-granules",
    index: "03 / 05",
    shortName: "MnO₂ Granules",
    name: "Manganese Di-oxide Granules",
    formula: "MnO₂",
    grade: "Filtration & Catalytic Grade (0.5 – 5.0 mm)",
    form: "Precision-Screened Crushed Granules",
    packaging: "25 kg bags or bulk filtration media sacks",
    purityRange: "0.5 – 5.0 mm Controlled Mesh",
    appearance: "Dense crushed steel-grey & charcoal mineral granules",
    summary:
      "Catalytic granular filtration media engineered for municipal and industrial water treatment beds removing dissolved iron, manganese, and H₂S.",
    details:
      "Crushed and multi-deck screened to narrow particle distributions for low pressure drop, high attrition hardness, and extended filter bed life.",
    applications: ["Water Treatment", "Iron & H₂S Removal", "Potable Filtration", "Catalysis"],
    visualMode: "granules",
    tintHex: "#272A30",
    rimAccent: "#474D57",
  },
  {
    id: "mnso4-powder",
    index: "04 / 05",
    shortName: "MnSO₄ Powder",
    name: "Manganese Sulphate (MnSO₄) Powder",
    formula: "MnSO₄·H₂O",
    grade: "Agriculture, Feed & Pharma Grade (30% – 32% Mn)",
    form: "Crystalline Monohydrate Powder",
    packaging: "10 kg / 25 kg moisture-barrier bags or bulk",
    purityRange: "30% – 32% Mn (Monohydrate)",
    appearance: "Pale rose-pink free-flowing crystalline powder",
    summary:
      "High-solubility Manganese Sulphate Monohydrate supporting crop chlorophyll synthesis, foliar fertilizers, livestock feed, and WHO-GMP industrial uses.",
    details:
      "Refined through controlled digestion and crystallization for rapid dissolution and low heavy-metal impurities across agricultural and specialty chemical sectors.",
    applications: ["Agriculture & Fertilizers", "Animal Feed", "Optimizing Health", "Electroplating"],
    visualMode: "powder-pink",
    tintHex: "#E8BEC7",
    rimAccent: "#D79AA7",
  },
  {
    id: "mnso4-solution",
    index: "05 / 05",
    shortName: "MnSO₄ Solution",
    name: "Manganese Sulphate Solution",
    formula: "MnSO₄ (aq)",
    grade: "Liquid Industrial, Fertigation & Feed Grade",
    form: "Clear Aqueous Mineral Solution",
    packaging: "HDPE carboys, IBC totes, or bulk tanker dispatch",
    purityRange: "Filtered High-Solubility Liquid Concentrate",
    appearance: "Clear pale-rose aqueous mineral solution",
    summary:
      "Ready-to-blend liquid manganese sulphate concentrate formulated for zero-sediment dosing in liquid micronutrient fertilizers, feed mills, and chemical plants.",
    details:
      "Eliminates dust handling and dissolution lag in automated continuous dosing systems, backed by batch specific-gravity, pH, and assay certification.",
    applications: ["Liquid Fertilizers", "Automated Feed Dosing", "Water Conditioning", "Chemical Processing"],
    visualMode: "solution",
    tintHex: "#F3D6DC",
    rimAccent: "#E2B2BD",
  },
];

export const COMPANY_METRICS = [
  {
    value: "20+",
    label: "Years Of Industry Experience",
    image: assetPath("/frames/bento_mine_aerial.jpg"),
  },
  {
    value: "2200",
    label: "MT/Month Production Capacity",
    image: assetPath("/frames/bento_fleet_loading.jpg"),
  },
  {
    value: "3",
    label: "State-Of-The-Art Manufacturing Plants",
    image: assetPath("/frames/bento_pit_descent.jpg"),
  },
  {
    value: "50MT",
    label: "Kiln Largest in Central India",
    image: assetPath("/images/bento_kiln.jpg"),
    fallbackImage: assetPath("/frames/bento_hero_ore.jpg"),
  },
];

export interface ApplicationItem {
  id: string;
  title: string;
  image: string;
  video: string;
  fallbackImage: string;
  accentFrom: string;
  accentTo: string;
}

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: "battery",
    title: "Battery Industry",
    image: assetPath("/images/app_battery.jpg"),
    video: assetPath("/videos/app_battery.mp4"),
    fallbackImage: assetPath("/frames/bento_powder_dish.jpg"),
    accentFrom: "#233219",
    accentTo: "#4f702b",
  },
  {
    id: "glass-ceramics",
    title: "Glass & Ceramic Industry",
    image: assetPath("/images/app_glass.jpg"),
    video: assetPath("/videos/app_glass.mp4"),
    fallbackImage: assetPath("/frames/bento_fleet_loading.jpg"),
    accentFrom: "#3c210d",
    accentTo: "#8a4c1b",
  },
  {
    id: "optimizing-health",
    title: "Optimizing Health",
    image: assetPath("/images/app_health.jpg"),
    video: assetPath("/videos/app_health.mp4"),
    fallbackImage: assetPath("/frames/bento_hero_ore.jpg"),
    accentFrom: "#382430",
    accentTo: "#73465f",
  },
  {
    id: "agriculture",
    title: "Agriculture & Fertilizers",
    image: assetPath("/images/app_agriculture.webp"),
    video: assetPath("/videos/app_agriculture.mp4"),
    fallbackImage: assetPath("/frames/bento_mine_aerial.jpg"),
    accentFrom: "#1e3522",
    accentTo: "#467549",
  },
  {
    id: "animal-nutrition",
    title: "Animal Nutrition",
    image: assetPath("/images/app_animal_nutrition.webp"),
    video: assetPath("/videos/app_animal_nutrition.mp4"),
    fallbackImage: assetPath("/frames/bento_powder_dish.jpg"),
    accentFrom: "#33291c",
    accentTo: "#6e5539",
  },
  {
    id: "water-treatment",
    title: "Water Treatment",
    image: assetPath("/images/blog_water.jpg"),
    video: assetPath("/videos/app_water.mp4"),
    fallbackImage: assetPath("/frames/bento_crushing_milling.jpg"),
    accentFrom: "#152b38",
    accentTo: "#2d5d75",
  },
  {
    id: "steel-ferroalloys",
    title: "Steel & Ferroalloys",
    image: assetPath("/images/app_steel.webp"),
    video: assetPath("/videos/app_steel.mp4"),
    fallbackImage: assetPath("/frames/bento_pit_descent.jpg"),
    accentFrom: "#23262b",
    accentTo: "#4b525c",
  },
];

export const CERTIFICATIONS = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    detail: "Standardized batch traceability from raw ore grading through finished bulk dispatch.",
  },
  {
    code: "WHO-GMP",
    title: "Good Manufacturing Practice",
    detail: "Hygienic, contamination-controlled chemical processing, milling, and moisture-barrier packaging.",
  },
  {
    code: "FAMI-QS",
    title: "Specialty Feed Safety",
    detail: "Internationally audited feed-safety assurance for livestock and poultry trace minerals.",
  },
  {
    code: "NON-GMO",
    title: "Verified Mineral Purity",
    detail: "Clean inorganic mineral derivatives compliant with global agricultural and export standards.",
  },
];

export const TECHNICAL_GUIDES = [
  {
    id: "guide-water-sourcing",
    category: "Procurement guide",
    title: "Understanding manganese materials for industrial sourcing",
    subtitle: "Evaluating MnO₂ assay grades (55%–84%) and mesh tolerances for water & chemical buyers.",
    image: assetPath("/images/blog_water.jpg"),
    fallbackImage: assetPath("/frames/bento_crushing_milling.jpg"),
    bullets: [
      "Assay verification: 75%–84% MnO₂ for battery & KMnO₄ oxidation vs. 55%–70% for ceramic colorants.",
      "Granule screening: 0.5–5.0 mm catalytic granules maintain optimal hydraulic flow in water treatment vessels.",
      "Batch documentation: Request COA assay, moisture, and bulk density certificates prior to bulk scheduling.",
    ],
  },
  {
    id: "guide-feed-specs",
    category: "Procurement guide",
    title: "Comparing MnO and MnSO₄ specifications for bulk procurement",
    subtitle: "Balancing elemental Mn concentration, solubility, and FAMI-QS compliance in feed & fertilizer lots.",
    image: assetPath("/images/blog_sourcing.jpg"),
    fallbackImage: assetPath("/frames/bento_powder_dish.jpg"),
    bullets: [
      "Rotary-kiln MnO (30%–60% Mn) delivers high elemental concentration for dry animal feed premixes.",
      "Crystalline MnSO₄·H₂O (30%–32% Mn) offers rapid water solubility for foliar sprays and fertigation.",
      "Export readiness: Confirm FAMI-QS, WHO-GMP, and heavy-metal limits on every commercial lot.",
    ],
  },
  {
    id: "guide-kiln-processing",
    category: "Procurement guide",
    title: "Quality benchmarks in rotary-kiln manganese oxide manufacturing",
    subtitle: "How thermal reduction in our 50MT kiln ensures consistent bioavailability and mesh uniformity.",
    image: assetPath("/images/bento_kiln.jpg"),
    fallbackImage: assetPath("/frames/bento_fleet_loading.jpg"),
    bullets: [
      "Uniform high-temperature reduction converts raw pyrolusite ore into acid-soluble, bioavailable MnO.",
      "Closed-circuit micronized milling prevents oversize grit and guarantees repeatable batch reactivity.",
      "Flexible packaging across 10 kg, 20 kg, 25 kg HDPE bags, jumbo sacks, and liquid bulk tankers.",
    ],
  },
];

export interface ProjectItem {
  id: string;
  code: string;
  category: "Manufacturing Plants" | "Water Treatment" | "Battery & Energy" | "Agriculture & Feed";
  title: string;
  location: string;
  capacityOrGrade: string;
  materialSupplied: string;
  summary: string;
  highlights: string[];
  image: string;
  fallbackImage: string;
}

export const INDUSTRIAL_PROJECTS: ProjectItem[] = [
  {
    id: "central-india-50mt-kiln",
    code: "PRJ-01",
    category: "Manufacturing Plants",
    title: "50MT Rotary Kiln Reduction Complex — Central India's Largest",
    location: "Unit I · Amdi Phata, Parseoni Road, Nagpur",
    capacityOrGrade: "50 MT Kiln Capacity",
    materialSupplied: "Manganese Oxide (MnO 30%–60%)",
    summary:
      "Flagship high-temperature reduction roasting installation engineered to convert selected Central Indian manganese ore into high-bioavailability MnO powder with continuous thermal control.",
    highlights: [
      "Largest dedicated manganese reduction rotary kiln installation in Central India.",
      "Automated temperature profiling ensuring uniform MnO conversion and low residual MnO₂.",
      "Integrated closed-circuit milling and dust-controlled 20/25 kg & jumbo bag packing lines.",
    ],
    image: assetPath("/images/bento_kiln.jpg"),
    fallbackImage: assetPath("/frames/bento_mine_aerial.jpg"),
  },
  {
    id: "butibori-chemical-milling-unit",
    code: "PRJ-02",
    category: "Manufacturing Plants",
    title: "Butibori Micronized Milling & MnSO₄ Crystallization Plant",
    location: "Unit II · Bramhani, Butibori Industrial Corridor, Nagpur",
    capacityOrGrade: "2,200 MT / Month Combined Output",
    materialSupplied: "MnSO₄·H₂O Powder, Liquid MnSO₄ & Micronized MnO₂",
    summary:
      "State-of-the-art chemical digestion, filtration, crystallization, and fine-grinding facility supporting WHO-GMP and ISO 9001:2015 certified domestic and export shipments.",
    highlights: [
      "Contamination-controlled crystallization lines producing pale-pink 30%–32% Mn monohydrate powder.",
      "Dedicated zero-sediment liquid MnSO₄ filtration and bulk tanker/IBC dispatch bay.",
      "In-house wet-chemical quality assurance laboratory issuing batch-wise Certificates of Analysis.",
    ],
    image: assetPath("/frames/bento_fleet_loading.jpg"),
    fallbackImage: assetPath("/frames/bento_pit_descent.jpg"),
  },
  {
    id: "municipal-water-filtration-beds",
    code: "PRJ-03",
    category: "Water Treatment",
    title: "Catalytic MnO₂ Granular Media Supply for Multi-Vessel Water Plants",
    location: "Municipal & Industrial WTP Deployments · Pan-India",
    capacityOrGrade: "0.5 – 5.0 mm Precision Mesh",
    materialSupplied: "Manganese Di-oxide (MnO₂) Granules",
    summary:
      "Bulk supply of high-density crushed and multi-deck screened catalytic MnO₂ filtration granules for pressurized iron, dissolved manganese, and hydrogen sulfide removal beds.",
    highlights: [
      "Narrow effective size uniformity minimizing filter bed head-loss and channeling.",
      "High attrition resistance engineered to withstand repeated air-water backwash cycles.",
      "Custom 25 kg and bulk vessel-loading sacks tailored to site commissioning schedules.",
    ],
    image: assetPath("/images/blog_water.jpg"),
    fallbackImage: assetPath("/frames/bento_crushing_milling.jpg"),
  },
  {
    id: "battery-cathode-mno2-program",
    code: "PRJ-04",
    category: "Battery & Energy",
    title: "High-Activity Cathode Grade MnO₂ Industrial Supply Program",
    location: "Dry-Cell & Specialty Battery Manufacturers",
    capacityOrGrade: "75% – 84% High-Assay MnO₂",
    materialSupplied: "Manganese Di-oxide (MnO₂) Micronized Powder",
    summary:
      "Long-term raw material grading and micronized grinding program delivering high electrochemical activity MnO₂ lots with tightly controlled heavy-metal and moisture thresholds.",
    highlights: [
      "Selective beneficiation of high-pyrolusite ore bodies from Central India's mineral belt.",
      "Fine micronized particle distribution maximizing cathode discharge efficiency.",
      "Lot-to-lot assay repeatability verified prior to moisture-barrier dispatch.",
    ],
    image: assetPath("/images/app_battery.jpg"),
    fallbackImage: assetPath("/frames/bento_powder_dish.jpg"),
  },
  {
    id: "fami-qs-feed-nutrition-chain",
    code: "PRJ-05",
    category: "Agriculture & Feed",
    title: "FAMI-QS & NON-GMO Trace-Mineral Premix Supply Chain",
    location: "Commercial Poultry, Livestock & Foliar Fertilizer Formulators",
    capacityOrGrade: "FAMI-QS · WHO-GMP · NON-GMO",
    materialSupplied: "Feed-Grade MnO Powder & Water-Soluble MnSO₄",
    summary:
      "Audited specialty feed and micronutrient fertilizer supply program providing dioxin-tested, heavy-metal-screened manganese inputs for high-performance nutrition premixes.",
    highlights: [
      "Full compliance with international FAMI-QS specialty feed safety protocols.",
      "Dual dry-powder (MnO / MnSO₄) and liquid fertigation (MnSO₄ aq) supply capability.",
      "Traceable raw-ore-to-bag batch coding across all 10 kg, 20 kg, and 25 kg shipments.",
    ],
    image: assetPath("/images/app_health.jpg"),
    fallbackImage: assetPath("/frames/bento_powder_pouring.jpg"),
  },
  {
    id: "ceramic-glass-furnace-colorants",
    code: "PRJ-06",
    category: "Battery & Energy",
    title: "High-Temperature Ceramic Glaze, Brick Stain & Glass Decolorizing Supply",
    location: "Architectural Brick, Tile & Container Glass Plants",
    capacityOrGrade: "55% – 75% Controlled Mesh MnO₂ / MnO",
    materialSupplied: "Ceramic-Grade MnO₂ & MnO Powders",
    summary:
      "Customized mesh-classified manganese oxides formulated for repeatable umber/charcoal chromatic development in tunnel kilns and iron-tint neutralization in molten glass furnaces.",
    highlights: [
      "Tailored mesh distributions for speckle-free glazes or textured architectural brick faces.",
      "Consistent thermal oxidation profile across high-temperature firing curves.",
      "Dedicated bulk contract scheduling preventing kiln color-shift between production runs.",
    ],
    image: assetPath("/images/app_glass.jpg"),
    fallbackImage: assetPath("/frames/bento_hero_ore.jpg"),
  },
];

export const CONTACT_INFO = {
  legalName: "Evergreen Manganese & Minerals Industries Pvt. Ltd.",
  group: "A Subsidiary of Empire Group (Est. 1992)",
  headOffice:
    "Brijdhaam Apartment, Chhapru Nagar Square, Central Avenue Road, Nagpur, Maharashtra - 440008, India",
  works: [
    {
      name: "Unit I · Parseoni Works",
      address: "Amdi Phata, Parshivani Road, Nagpur, Maharashtra - 441105, India",
    },
    {
      name: "Unit II · Butibori Works",
      address:
        "7/2, On Butibori Jamb Road, Near Toll Naka, At Bramhani Post Borkhedi, Dist. Nagpur, Maharashtra, India",
    },
  ],
  phones: ["+91-9373162747", "+91-8007325000"],
  emails: ["sales@evergreenpl.com", "info@evergreenpl.com"],
  website: "https://www.evergreenpl.com/",
};
