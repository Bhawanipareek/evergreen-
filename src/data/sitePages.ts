import { assetPath } from "@/lib/assetPath";

export interface LeadershipMember {
  number: string;
  name: string;
  role: string;
  initials: string;
  image: string;
  bio: string;
}

export interface ProductDetailPage {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  formula: string;
  tags: string[];
  cardSummary: string;
  description: string;
  grade: string;
  form: string;
  packaging: string;
  purityRange: string;
  appearance: string;
  plateImage: string;
  heroImage: string;
  applications: string[];
  faqs: { question: string; answer: string }[];
}

export interface CertificateDetail {
  id: string;
  code: string;
  name: string;
  issuer: string;
  certificateType: string;
  scope: string;
  certificateNumber?: string;
  famiId?: string;
  validUntil?: string;
  category?: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Plant & Machinery" | "Mining & Ore" | "Products & Lab" | "Leadership & Works";
  stage: string;
  image: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  ctaParagraph: string;
}

export const ABOUT_DATA = {
  eyebrow: "ABOUT US",
  headline: "Journey of Excellence",
  subheadline: "Humble beginnings, open-minded learning, and growth!",
  storyParagraphs: [
    "Since 1992, EMPIRE GROUP has been engaged in the cargo moving industry. Over the years, we expanded our operations into heavy steel pipe laying and manganese processing.",
    "Evergreen Manganese & Minerals Industries Pvt. Ltd. grew from a modest beginning to an industry leader. One of the leaders in manganese manufacturing, innovation, and sustainability, we are led by our visionary founder, Mr. J P Sharma.",
    "Our journey is a commitment to quality, industry applications, and the overall well-being of humanity. From a small start in transportation to establishing state-of-the-art facilities and gaining international certifications, our story is a story of continuous growth, dedication to excellence, and a balance of industry leadership and social responsibility.",
    "Today, we enjoy being a name of trust because our efforts contribute to the success of various sectors through our high-quality manganese solutions.",
  ],
  leadership: [
    {
      number: "01",
      name: "Mr. J P Sharma",
      role: "Managing Director",
      initials: "JP",
      image: assetPath("/images/leader_1.webp"),
      bio: "Visionary founder of Empire Group and Evergreen Minerals, pioneering sustainable manganese processing and industrial growth since 1992.",
    },
    {
      number: "02",
      name: "Mr. Yash Sharma",
      role: "Director",
      initials: "YS",
      image: assetPath("/images/leader_2.webp"),
      bio: "Driving modern plant operations, international quality certifications, and global commercial partnerships across key industrial sectors.",
    },
    {
      number: "03",
      name: "Mr. Vipul Sharma",
      role: "Director",
      initials: "VS",
      image: assetPath("/images/leader_3.webp"),
      bio: "Leading strategic infrastructure expansion, logistics integration, and multi-unit production excellence across Central India.",
    },
  ] as LeadershipMember[],
  introduction: {
    eyebrow: "OUR INTRODUCTION",
    heading: "Setting the industry standards in Manganese excellence!",
    body: "A subsidiary of Empire Group, Evergreen Manganese & Minerals Industries Pvt. Ltd. is one of the leading manufacturers of high-quality, industry-standard manganese products. We are committed to excellence, sustainability, and community empowerment since our establishment in 1992.",
  },
  associates: [
    {
      name: "Empire Transport Carriers",
      focus: "Heavy Industrial Freight & Bulk Mineral Transport",
    },
    {
      name: "Empire Cargo Movers",
      focus: "Pan-India Logistics & Commercial Cargo Network",
    },
    {
      name: "Evergreen Cargo Movers",
      focus: "Dedicated Mineral Supply Chain & Dispatch Fleet",
    },
    {
      name: "Vipul Sharma Associates",
      focus: "Infrastructure, Pipe Laying & Industrial Operations",
    },
  ],
  vision:
    "To be a global leader in manganese manufacturing, known for commitment to quality, innovation, and sustainability while positively impacting communities and industries worldwide.",
  mission:
    "We are dedicated to delivering superior mineral solutions tailored to meet our customers' needs.",
  infrastructure:
    "Our state-of-the-art facilities boast a wide range of advanced machinery—including Central India's largest 50MT rotary kiln and automated micronized milling lines—designed to ensure precise and efficient production processes.",
  values: [
    {
      title: "Quality",
      description:
        "Each of our mineral products exceeds industry standards and offers superior performance along with trustworthy reliability.",
    },
    {
      title: "Sustainability",
      description:
        "We are committed to being responsible for the environment. We have built our eco-friendly practices to minimize our footprint. Our actions are planned and executed with the perspective of promoting sustainable development.",
    },
    {
      title: "Empowering Communities",
      description:
        "Our communities build us, and with that in mind, we support local schools, healthcare facilities, and environmental conservation projects to ensure the well-being of our communities.",
    },
  ],
};

export const PRODUCT_METRICS = [
  { value: "30% – 60%", label: "Manganese Oxide (MnO) Assay Range" },
  { value: "55% – 84%", label: "MnO₂ Industrial Grade Purity" },
  { value: "0.5 – 5 mm", label: "Precision Screened Granule Mesh" },
  { value: "30% – 32%", label: "MnSO₄·H₂O Elemental Manganese" },
];

export const PRODUCT_PAGES: ProductDetailPage[] = [
  {
    slug: "manganese-di-oxide-mno2-powder",
    index: "01",
    name: "Manganese Di-oxide (MnO2) Powder",
    shortName: "MnO₂ Powder",
    formula: "MnO₂",
    tags: ["Battery Manufacturing", "Ceramics", "Manganese Di-oxide Powder"],
    cardSummary:
      "High-grade powder catering to battery, pigment, and water filtration industries, ensuring quality and reliability.",
    description:
      "Evergreen's Manganese Di-oxide Powder is a versatile compound widely used in batteries, ceramics, and water treatment processes. Its high purity and fine particle size ensure optimal performance in various applications.",
    grade: "Industry Grade (55% – 84% MnO₂)",
    form: "Fine Micronized Powder",
    packaging: "25 kg bags or customizable bulk packaging",
    purityRange: "55% – 84% MnO₂",
    appearance: "Distinctive deep charcoal / dark brown mineral powder",
    plateImage: assetPath("/frames/plates/plate_black.webp"),
    heroImage: assetPath("/images/app_battery.jpg"),
    applications: [
      "Dry-Cell & Specialty Battery Cathodes",
      "Glass Decolorizing & Ceramic Glazes",
      "Brick Colorants & Pigments",
      "Chemical Oxidation & Water Filtration",
    ],
    faqs: [
      {
        question: "What are the sizes available?",
        answer:
          "Our Manganese Di-oxide Powder is offered in various particle sizes and mesh grades, catering to specific requirements. Choose from a range of micronized options to meet your application's exact specifications.",
      },
      {
        question: "What colors and packaging are available?",
        answer:
          "The powder is available in a distinctive dark charcoal-brown color and is packaged in durable 25 kg HDPE bags or customizable bulk packaging for your convenience.",
      },
      {
        question: "What is the source and raw material used?",
        answer:
          "Sourced from high-quality manganese ore, our Manganese Di-oxide Powder undergoes a meticulous beneficiation and milling process to guarantee superior purity and performance.",
      },
      {
        question: "What are the policies for International orders?",
        answer:
          "We adhere to strict quality standards for both domestic and international orders. Our products are shipped promptly with full batch COA documentation, and our customer service team is readily available to ensure a seamless and reliable experience for our global clients.",
      },
    ],
  },
  {
    slug: "manganese-dioxide-granules",
    index: "02",
    name: "Manganese Dioxide Granules",
    shortName: "MnO₂ Granules",
    formula: "MnO₂",
    tags: ["Water Filtration", "Chemical Applications", "Manganese Dioxide Granules"],
    cardSummary:
      "Crucial for water treatment plants, our granules ensure efficient filtration and clean water supply.",
    description:
      "Evergreen's Manganese Dioxide Granules are engineered for exceptional performance in water filtration systems and chemical applications. With controlled particle size and high reactivity, these granules ensure efficient and reliable results across various industrial processes.",
    grade: "Industry & Catalytic Filtration Grade (0.5 – 5.0 mm)",
    form: "Precision-Screened Granules",
    packaging: "25 kg bags or customizable bulk packaging",
    purityRange: "0.5 – 5.0 mm Controlled Mesh",
    appearance: "Dense steel-grey & charcoal crushed mineral granules",
    plateImage: assetPath("/frames/plates/plate_slate.webp"),
    heroImage: assetPath("/images/blog_water.jpg"),
    applications: [
      "Municipal & Industrial Water Treatment Plants",
      "Dissolved Iron & Manganese Removal",
      "Hydrogen Sulfide (H₂S) Catalytic Oxidation",
      "Pressurized Potable Filtration Vessels",
    ],
    faqs: [
      {
        question: "What are the sizes available?",
        answer:
          "Our catalytic Manganese Dioxide Granules are multi-deck screened across 0.5 mm to 5.0 mm fractions, including standard filtration media mesh ranges tailored to minimize pressure drop in water treatment vessels.",
      },
      {
        question: "What colors and packaging are available?",
        answer:
          "The granules have a dense dark steel-grey to charcoal mineral finish and are supplied in moisture-protected 25 kg bags or customizable bulk filtration media sacks.",
      },
      {
        question: "What is the source and raw material used?",
        answer:
          "Crushed and graded from high-density pyrolusite manganese ore, our granules deliver high attrition hardness and extended service life across repeated backwash cycles.",
      },
      {
        question: "What are the policies for International orders?",
        answer:
          "Evergreen supports both domestic and export water-treatment deployments with batch sieve analysis, assay certification, and streamlined container or bulk dispatch worldwide.",
      },
    ],
  },
  {
    slug: "manganese-oxide-mno-powder",
    index: "03",
    name: "Manganese Oxide (MnO) Powder",
    shortName: "MnO Powder",
    formula: "MnO",
    tags: ["Feed Grade", "Agriculture Grade", "Chemical Grade"],
    cardSummary:
      "Essential for animal feed and fertilizer industries, our powder guarantees optimal nutrition and crop yield.",
    description:
      "Evergreen's Manganese Oxide Powder is a versatile compound with applications ranging from ceramics to agriculture. Produced in Central India's largest 50MT rotary kiln and known for its consistent quality and purity, this powder ensures optimal performance across diverse industrial sectors.",
    grade: "Feed, Fertilizer & Chemical Grade (30% – 60% Mn)",
    form: "Roasted Fine Powder",
    packaging: "20 kg / 25 kg bags or customizable bulk packaging",
    purityRange: "30% – 60% Mn",
    appearance: "Characteristic dark roasted umber-brown powder",
    plateImage: assetPath("/frames/plates/plate_umber.webp"),
    heroImage: assetPath("/images/bento_kiln.jpg"),
    applications: [
      "FAMI-QS Certified Poultry & Livestock Feed Premixes",
      "Micronutrient & Soil Fertilizer Blends",
      "Ceramic Glazes & High-Temp Colorants",
      "Metallurgical & Chemical Synthesis",
    ],
    faqs: [
      {
        question: "What are the sizes available?",
        answer:
          "Available in controlled fine-milled mesh sizes suited for uniform blending in animal feed premixes, granular fertilizers, and ceramic formulations.",
      },
      {
        question: "What colors and packaging are available?",
        answer:
          "With a characteristic dark brown color, the powder is packaged in durable 20 kg bags or can be custom-packaged for bulk orders. This ensures convenient handling and storage while meeting the demands of diverse applications.",
      },
      {
        question: "What is the source and raw material used?",
        answer:
          "Derived from high-quality manganese ore through a meticulous rotary-kiln reduction manufacturing process, our Manganese Oxide Powder is sourced to provide consistent purity and performance, meeting the rigorous standards of various industries.",
      },
      {
        question: "What are the policies for International orders?",
        answer:
          "Evergreen maintains a commitment to quality assurance for both domestic and international orders. Our streamlined shipping process and responsive customer support team ensure a smooth and reliable experience for clients globally.",
      },
    ],
  },
  {
    slug: "manganese-sulfate-mnso4",
    index: "04",
    name: "Manganese Sulfate (MnSO4)",
    shortName: "MnSO₄ Powder",
    formula: "MnSO₄·H₂O",
    tags: ["Agriculture", "Fertilizers", "Manganese Sulfate"],
    cardSummary:
      "Versatile product utilized in pharmaceuticals and agriculture, offering superior quality and performance.",
    description:
      "Evergreen's Manganese Sulfate is a key component in the agriculture and fertilizer industry, known for promoting healthy plant growth and addressing manganese deficiencies. Our high-purity crystalline monohydrate sulfate ensures optimal effectiveness in various soil, foliar, and feed applications.",
    grade: "Agriculture, Feed & Pharma Grade (30% – 32% Mn)",
    form: "Crystalline Powder",
    packaging: "10 kg / 25 kg bags or customizable bulk packaging",
    purityRange: "30% – 32% Mn (Monohydrate)",
    appearance: "Pale rose-pink free-flowing crystalline powder",
    plateImage: assetPath("/frames/plates/plate_rose.webp"),
    heroImage: assetPath("/images/app_health.jpg"),
    applications: [
      "Crop Chlorophyll & Micronutrient Fertilizers",
      "Foliar Sprays & Fertigation Systems",
      "Animal Nutrition & Trace Mineral Premixes",
      "WHO-GMP Industrial & Chemical Processes",
    ],
    faqs: [
      {
        question: "What are the sizes available?",
        answer:
          "Supplied as a free-flowing crystalline monohydrate powder with controlled particle distribution for rapid water dissolution and dust-minimized handling.",
      },
      {
        question: "What colors and packaging are available?",
        answer:
          "Recognizable by its pale rose-pink crystalline appearance, it is packed in moisture-barrier 10 kg and 25 kg HDPE bags or customizable bulk jumbo sacks.",
      },
      {
        question: "What is the source and raw material used?",
        answer:
          "Sourced from high-quality manganese ore, our Manganese Sulfate undergoes a meticulous digestion and crystallization process to guarantee superior purity and effectiveness in addressing manganese deficiencies in soil and feed.",
      },
      {
        question: "What are the policies for International orders?",
        answer:
          "Evergreen is committed to providing top-quality Manganese Sulfate for both domestic and international agricultural applications. Our efficient shipping process and dedicated customer support team ensure a seamless experience for clients worldwide.",
      },
    ],
  },
  {
    slug: "manganese-sulfate-solution",
    index: "05",
    name: "Manganese Sulfate Solution",
    shortName: "MnSO₄ Solution",
    formula: "MnSO₄ (aq)",
    tags: ["Animal Nutrition", "Water Treatment", "Manganese Sulfate Solution"],
    cardSummary:
      "Ideal for pharmaceuticals and agricultural applications, providing consistent quality and efficacy.",
    description:
      "Evergreen's Manganese Sulfate Solution is a ready-to-blend aqueous compound widely used in animal nutrition, industrial processes, fertigation, and water treatment. With high solubility, zero sediment, and consistent quality, it ensures optimal results in automated dosing applications.",
    grade: "Industrial and Feed Grade",
    form: "Clear Aqueous Solution",
    packaging: "HDPE carboys, IBC totes, or customizable bulk tanker packaging",
    purityRange: "Filtered High-Solubility Liquid Concentrate",
    appearance: "Clear pale-rose aqueous mineral solution",
    plateImage: assetPath("/frames/plates/plate_white.webp"),
    heroImage: assetPath("/images/blog_sourcing.jpg"),
    applications: [
      "Liquid Micronutrient Fertilizers & Fertigation",
      "Automated Feed Mill Liquid Dosing",
      "Water Conditioning & Industrial Treatment",
      "Continuous Chemical Processing Lines",
    ],
    faqs: [
      {
        question: "What concentrations and specifications are available?",
        answer:
          "Tailored for versatility, our Manganese Sulfate Solution is supplied in customer-specified concentrations with verified specific gravity, pH, and elemental Mn assay for industrial processes, fertigation, or animal nutrition.",
      },
      {
        question: "What colors and packaging are available?",
        answer:
          "Supplied as a clear pale-rose aqueous concentrate, packaged in sealed HDPE carboys, IBC totes, or custom bulk tanker dispatches for zero-dust handling and direct automated dosing.",
      },
      {
        question: "What is the source and raw material used?",
        answer:
          "Sourced from high-quality manganese ore, our Manganese Sulfate Solution undergoes rigorous digestion and fine filtration to maintain superior purity and effectiveness, meeting the stringent standards of various industries.",
      },
      {
        question: "What are the policies for International orders?",
        answer:
          "Evergreen upholds a commitment to quality assurance for both domestic and international orders. Our streamlined shipping process and responsive customer support team ensure a smooth and reliable experience for clients globally.",
      },
    ],
  },
];

export const CERTIFICATES_DATA: CertificateDetail[] = [
  {
    id: "who-gmp",
    code: "WHO-GMP",
    name: "Good Manufacturing Practice Compliance",
    issuer: "Global Certification Services",
    certificateType: "Certificate of Compliance",
    scope:
      "Hygienic, contamination-controlled manufacturing, chemical processing, milling, and moisture-barrier packaging of industrial and specialty manganese compounds.",
    highlights: [
      "Verified Good Manufacturing Practices across plant operations",
      "Strict batch hygiene, dust control, and moisture-barrier packaging",
      "Traceable in-house wet-chemical quality verification",
    ],
  },
  {
    id: "non-gmo",
    code: "NON-GMO",
    name: "NON-GMO Purity Certification",
    issuer: "International Certification & Inspection UK Ltd.",
    certificateType: "Certificate of Compliance",
    scope: "Production of Specialty Feed Ingredients By Chemical Process.",
    highlights: [
      "Clean inorganic mineral derivatives free from GMO inputs",
      "Audited for global agricultural and specialty feed exports",
      "Compliant with international buyer purity requirements",
    ],
  },
  {
    id: "iso-9001",
    code: "ISO 9001:2015",
    name: "Quality Management System",
    issuer: "Universal Certification Services Private Limited",
    certificateType: "ISO 9001:2015 QMS Certification",
    scope:
      "Standardized quality management covering raw manganese ore grading, rotary kiln reduction, micronized milling, crystallization, and bulk dispatch.",
    highlights: [
      "End-to-end lot traceability from raw ore to finished bag",
      "Consistent assay repeatability and sieve accuracy",
      "Continuous process audits and customer satisfaction controls",
    ],
  },
  {
    id: "fami-qs",
    code: "FAMI-QS",
    name: "Specialty Feed Safety (Version 6)",
    issuer: "Eurofins Food Assurance India Pvt. Ltd.",
    certificateType: "FAMI-QS CODE (Version 6)",
    certificateNumber: "EI_FA_FAMI_003",
    famiId: "FAMI-2174",
    validUntil: "25-12-2026",
    category: "Feed Chain Category: K",
    scope:
      "Internationally audited specialty feed ingredient safety and quality assurance system for livestock and poultry trace-mineral manganese compounds.",
    highlights: [
      "Certificate No.: EI_FA_FAMI_003 · FAMI-QS-ID: FAMI-2174",
      "Feed Chain Category: K · Valid Until: 25-12-2026",
      "Dioxin-screened and heavy-metal-monitored feed mineral production",
    ],
  },
];

export const GALLERY_MEDIA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "50MT Rotary Kiln Reduction Facility",
    category: "Plant & Machinery",
    stage: "Unit I · Parseoni Works",
    image: assetPath("/images/bento_kiln.jpg"),
    description:
      "Central India's largest 50MT rotary kiln engineered for uniform high-temperature reduction roasting of manganese ore into bioavailable MnO.",
  },
  {
    id: "gal-2",
    title: "Open-Cast Manganese Mine Operations",
    category: "Mining & Ore",
    stage: "Central India Mineral Belt",
    image: assetPath("/frames/bento_mine_aerial.jpg"),
    description:
      "Aerial view of terraced open-cast manganese extraction benches supplying high-grade pyrolusite feedstock.",
  },
  {
    id: "gal-3",
    title: "Heavy Excavator & Haulage Fleet",
    category: "Mining & Ore",
    stage: "Empire Group Logistics",
    image: assetPath("/frames/bento_fleet_loading.jpg"),
    description:
      "Integrated pit excavation and haul tipper loading backed by Empire Group's 30+ year cargo moving heritage.",
  },
  {
    id: "gal-4",
    title: "Controlled Crushing & Micronized Milling",
    category: "Plant & Machinery",
    stage: "Unit II · Butibori Corridor",
    image: assetPath("/frames/bento_crushing_milling.jpg"),
    description:
      "Closed-circuit grinding and multi-deck screening lines delivering precise mesh fractions for industrial buyers.",
  },
  {
    id: "gal-5",
    title: "Selected High-Purity Pyrolusite Ore",
    category: "Mining & Ore",
    stage: "Incoming Assay & Grading",
    image: assetPath("/frames/bento_hero_ore.jpg"),
    description:
      "Carefully graded raw manganese ore stockpiles inspected for assay consistency prior to kiln or milling intake.",
  },
  {
    id: "gal-6",
    title: "Finished Micronized Manganese Powder",
    category: "Products & Lab",
    stage: "Batch COA Inspection",
    image: assetPath("/frames/bento_powder_dish.jpg"),
    description:
      "Laboratory sample dish showing uniform particle texture and deep mineral coloration after fine milling.",
  },
  {
    id: "gal-7",
    title: "Water Filtration & Catalytic Media Testing",
    category: "Products & Lab",
    stage: "Application Engineering",
    image: assetPath("/images/blog_water.jpg"),
    description:
      "Catalytic MnO₂ granules engineered for municipal and industrial potable water filtration vessels.",
  },
  {
    id: "gal-8",
    title: "Pit Descent & Mineral Processing Corridor",
    category: "Leadership & Works",
    stage: "Nagpur Manufacturing Hub",
    image: assetPath("/frames/bento_pit_descent.jpg"),
    description:
      "Three state-of-the-art manufacturing units operating across Parseoni and Butibori with 2,200 MT/month capacity.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "evergreens-journey-30-years-of-excellence-in-manganese-production",
    title: "Evergreen's Journey: 30 Years of Excellence in Manganese Production",
    category: "Company Legacy",
    tags: ["30 Years", "Empire Group", "Manganese Leadership"],
    readTime: "4 min read",
    image: assetPath("/images/bento_kiln.jpg"),
    excerpt:
      "Celebrating three decades of excellence since 1992—from humble beginnings in cargo transport to becoming a leading force in manganese manufacturing and sustainability.",
    sections: [
      {
        heading: "Introduction",
        body: "Celebrating three decades of excellence, Evergreen Manganese reflects on its remarkable journey in the realm of manganese production. From humble beginnings in 1992 to becoming a leading force in the industry, this article takes you on an exploration of the milestones, achievements, and contributions that define Evergreen's enduring legacy.",
      },
      {
        heading: "Milestones",
        body: "The journey of Evergreen Manganese is marked by significant milestones, each representing a step towards industry leadership. Whether it's the expansion of product offerings or the integration of sustainable practices, these milestones showcase the company's resilience, adaptability, and commitment to continuous improvement over the past 30 years.",
      },
      {
        heading: "Quality Commitment",
        body: "Evergreen Manganese's unwavering commitment to quality has been a cornerstone of its success. Throughout its journey, the company has consistently delivered high-quality manganese products, setting benchmarks for industry standards. The commitment to quality is not just a promise but a lived value, ingrained in every aspect of Evergreen's operations.",
      },
      {
        heading: "Sustainability",
        body: "In an era where sustainability is paramount, Evergreen Manganese has been a trailblazer. The company's dedication to environmentally responsible mining practices and community engagement exemplifies a holistic approach to sustainability. Evergreen's journey is not just about production; it's a narrative of responsible resource management and community-centric operations.",
      },
      {
        heading: "Company Achievements",
        body: "Evergreen Manganese's achievements extend beyond the balance sheets. Recognitions, international certifications including ISO 9001:2015, WHO-GMP, FAMI-QS, and NON-GMO, and industry accolades adorn the company's timeline, affirming its leadership in the manganese sector. These achievements validate Evergreen's commitment to excellence, innovation, and ethical business practices that have defined its 30-year legacy.",
      },
    ],
    ctaParagraph:
      "Join Evergreen Manganese in celebrating 30 years of excellence and innovation. Whether you're a longstanding partner or exploring potential collaborations, be a part of our journey towards a sustainable and thriving future. Contact Evergreen Minerals today to explore the possibilities of a partnership rooted in quality, sustainability, and the legacy of three decades of manganese production leadership.",
  },
  {
    slug: "manganese-and-community-empowerment-our-commitment-beyond-products",
    title: "Manganese and Community Empowerment: Our Commitment Beyond Products",
    category: "Sustainability & CSR",
    tags: ["Community", "Sustainability", "Social Responsibility"],
    readTime: "4 min read",
    image: assetPath("/frames/bento_mine_aerial.jpg"),
    excerpt:
      "Beyond manufacturing high-quality manganese products, discover how Evergreen Manganese invests in education, healthcare, and local community well-being.",
    sections: [
      {
        heading: "Introduction",
        body: "Beyond the production of high-quality manganese products, Evergreen Manganese holds a steadfast commitment to community empowerment. This article delves into the initiatives, partnerships, and positive impacts that extend beyond the realm of manufacturing. Discover how Evergreen Manganese is contributing to the well-being and development of local communities, aligning business success with social responsibility.",
      },
      {
        heading: "Benefits",
        body: "The benefits of Evergreen Manganese's commitment to community empowerment are far-reaching. By investing in education, healthcare, and sustainable development projects, the company creates a positive ripple effect that enhances the quality of life for residents in the areas where it operates. The emphasis on community well-being goes hand in hand with the pursuit of business success.",
      },
      {
        heading: "Market Opportunities",
        body: "As businesses worldwide increasingly prioritize social responsibility, the market opportunities for companies engaged in community empowerment are expanding. Evergreen Manganese's initiatives not only contribute to the greater good but also position the company as a responsible and ethical partner. This aligns with the values of stakeholders who seek products from companies making a positive impact on society.",
      },
      {
        heading: "Ease of Trade with Evergreen Minerals",
        body: "Trading with Evergreen Minerals is more than a transaction; it's a partnership that extends to the betterment of communities. By choosing Evergreen Manganese as a supplier, businesses actively contribute to community development projects. Evergreen Minerals facilitates this process by integrating community empowerment into its business model, creating a seamless and meaningful trade experience.",
      },
      {
        heading: "Quality and Assurance",
        body: "Just as Evergreen Manganese ensures quality in its products, it also upholds the quality of life for those in the surrounding communities. Through transparent and sustainable business practices, the company builds trust with both customers and residents. This commitment to quality and assurance extends beyond product manufacturing, fostering positive relationships with all stakeholders involved.",
      },
    ],
    ctaParagraph:
      "Make a difference beyond industry standards with Evergreen Minerals. Explore the positive impact of our community empowerment initiatives and discover how your partnership with us goes beyond the transaction. Businesses seeking to align with socially responsible suppliers are invited to contact Evergreen Minerals today.",
  },
  {
    slug: "innovation-in-battery-technology-the-manganese-advantage",
    title: "Innovation in Battery Technology: The Manganese Advantage",
    category: "Energy & Batteries",
    tags: ["Battery Technology", "MnO₂", "Energy Storage"],
    readTime: "4 min read",
    image: assetPath("/images/app_battery.jpg"),
    excerpt:
      "At the heart of the evolving battery technology landscape lies Manganese Di-oxide—delivering high energy density, thermal stability, and sustainable energy storage.",
    sections: [
      {
        heading: "Introduction",
        body: "At the heart of the ever-evolving battery technology landscape lies Manganese Di-oxide, a catalyst for innovation in energy storage. Evergreen Manganese's commitment to pushing the boundaries of efficiency and sustainability is evident in its range of high-quality products. This article explores the transformative role of Manganese Di-oxide, shedding light on its advantages in enhancing battery performance and contributing to a cleaner, more sustainable energy future.",
      },
      {
        heading: "Benefits",
        body: "Manganese Di-oxide stands as a stalwart in the realm of energy storage, offering advantages that extend beyond conventional battery technologies. Its high energy density, long cycle life, and thermal stability make it a preferred choice for manufacturers aiming to create batteries that are not only efficient but also eco-friendly. Evergreen Manganese's products exemplify these benefits, driving innovation in the energy storage sector.",
      },
      {
        heading: "Market Opportunities",
        body: "As the demand for efficient and sustainable energy storage solutions continues to soar, the market opportunities for manganese-based batteries expand. Evergreen Manganese positions itself at the forefront of this market, providing manufacturers with a reliable source of high-quality Manganese Di-oxide. The versatility of this compound opens avenues for the development of cutting-edge battery technologies.",
      },
      {
        heading: "Ease of Trade with Evergreen Minerals",
        body: "Navigating the energy storage landscape with Evergreen Minerals is marked by simplicity and reliability. Our Manganese Di-oxide, available in customizable bulk packaging, caters to the unique requirements of battery manufacturers. Evergreen Minerals facilitates ease of trade, ensuring that innovators in the energy sector have access to the essential components for building sustainable and high-performance batteries.",
      },
      {
        heading: "Quality and Assurance",
        body: "In the realm of energy storage, reliability is paramount. Evergreen Minerals places a strong emphasis on quality and assurance in the production of Manganese Di-oxide. Sourced from premium manganese ore, our products undergo rigorous testing to meet and exceed industry standards. This commitment to quality ensures that our customers receive a consistent and reliable supply for their battery manufacturing needs.",
      },
    ],
    ctaParagraph:
      "Elevate your energy storage solutions with Evergreen Minerals. Explore the advantages of Manganese Di-oxide in driving innovation and sustainability in battery technology. Battery manufacturers, researchers, and innovators—partner with Evergreen Minerals for a reliable source of high-quality manganese compounds.",
  },
  {
    slug: "revolutionizing-water-treatment-manganese-compounds-for-clean-and-safe-drinking-water",
    title: "Revolutionizing Water Treatment: Manganese Compounds for Clean and Safe Drinking Water",
    category: "Water Treatment",
    tags: ["Water Filtration", "MnO₂ Granules", "Potable Water"],
    readTime: "4 min read",
    image: assetPath("/images/blog_water.jpg"),
    excerpt:
      "How catalytic Manganese Dioxide granules and compounds remove dissolved iron, manganese, and contaminants to deliver clean, safe drinking water worldwide.",
    sections: [
      {
        heading: "Introduction",
        body: "In the pursuit of clean and safe drinking water, Manganese Dioxide and other manganese compounds emerge as unsung heroes. Evergreen Manganese's commitment to water treatment processes is evident in its range of high-quality products. This article sheds light on the significant role these compounds play in purifying water, ensuring access to clean and safe drinking water for communities worldwide.",
      },
      {
        heading: "Benefits",
        body: "Manganese Dioxide, a prominent player in Evergreen's product lineup, exhibits exceptional oxidative properties crucial for water treatment. These compounds effectively remove impurities, organic matter, and contaminants from water sources, ensuring the delivery of potable water to communities. The result is an enhancement in water quality, aligning with global efforts towards sustainable water management.",
      },
      {
        heading: "Market Opportunities",
        body: "With the growing global emphasis on water quality and accessibility, the market opportunities for manganese compounds in water treatment are expanding. Evergreen Manganese recognizes this vital need and stands ready to meet the rising demand. Our products offer reliable solutions for municipalities, water treatment plants, and industries seeking to contribute to a sustainable water future.",
      },
      {
        heading: "Ease of Trade with Evergreen Minerals",
        body: "Navigating the water treatment landscape with Evergreen Minerals is marked by efficiency and reliability. Our manganese compounds, packaged for optimal handling, cater to the unique requirements of water treatment processes. Evergreen Minerals facilitates ease of trade, ensuring that communities and industries have access to the essential tools for maintaining water purity.",
      },
      {
        heading: "Quality and Assurance",
        body: "The purity of water is non-negotiable, and Evergreen Minerals adheres to the highest standards of quality and assurance. Manganese Dioxide undergoes stringent quality control measures, sourced from premium manganese ore. This guarantees the effectiveness and reliability of our products in water treatment applications, fostering trust among our partners and customers.",
      },
    ],
    ctaParagraph:
      "Secure access to clean and safe drinking water with Evergreen Minerals. Explore the transformative impact of manganese compounds in water treatment and purification. Municipalities, water treatment plants, and industries—partner with Evergreen Minerals for high-quality manganese products.",
  },
  {
    slug: "manganese-in-agriculture-nurturing-crops-and-soil-for-a-greener-tomorrow",
    title: "Manganese in Agriculture: Nurturing Crops and Soil for a Greener Tomorrow",
    category: "Agriculture & Nutrition",
    tags: ["Agriculture", "MnSO₄", "Crop Yield"],
    readTime: "4 min read",
    image: assetPath("/images/app_health.jpg"),
    excerpt:
      "Unraveling the critical role of agricultural-grade Manganese Sulfate in activating plant enzymes, boosting photosynthesis, and restoring soil fertility.",
    sections: [
      {
        heading: "Introduction",
        body: "In the heart of agricultural innovation lies Manganese Sulfate, a key player in Evergreen Manganese's product arsenal. With a dedication to promoting healthy plant growth and addressing soil deficiencies, Evergreen Manganese's agricultural-grade products are sowing the seeds for a greener tomorrow. This article unravels the critical role of Manganese Sulfate and how its application can significantly impact crop yields and soil fertility.",
      },
      {
        heading: "Benefits",
        body: "Manganese Sulfate proves to be a game-changer in agriculture, acting as a catalyst for essential plant enzymes and contributing to photosynthesis. Its application addresses manganese deficiencies in soil, ensuring optimal nutrient absorption for plants. The result is not only increased crop yields but also enhanced crop quality, making it a cornerstone in sustainable farming practices.",
      },
      {
        heading: "Market Opportunities",
        body: "As the agricultural sector embraces sustainable and efficient farming practices, the demand for products like Manganese Sulfate continues to rise. Evergreen Manganese recognizes the evolving needs of the agricultural market and positions itself as a reliable supplier of high-quality Manganese Sulfate, offering opportunities for farmers and agricultural businesses to enhance their productivity.",
      },
      {
        heading: "Ease of Trade with Evergreen Minerals",
        body: "Navigating the agricultural landscape with Evergreen Minerals is a straightforward endeavor. Our Manganese Sulfate, available in moisture-barrier bags or customizable bulk packaging, ensures convenience in handling and application. Evergreen Minerals is committed to providing flexible and accessible solutions, making the trade experience smooth and efficient for our valued partners in agriculture.",
      },
      {
        heading: "Quality and Assurance",
        body: "Quality assurance is paramount in the agricultural sector, and Evergreen Minerals rises to the occasion. Our Manganese Sulfate undergoes rigorous testing and quality control measures, sourced from high-quality manganese ore. This guarantees the product's consistency, purity, and effectiveness, reinforcing its reliability for agricultural applications.",
      },
    ],
    ctaParagraph:
      "Elevate your agricultural practices with Evergreen Minerals. Discover the transformative impact of Manganese Sulfate on plant health and soil fertility. Whether you're a farmer, agronomist, or part of the agricultural supply chain, Evergreen Minerals is your trusted ally for high-quality Manganese Sulfate.",
  },
  {
    slug: "the-hidden-power-of-manganese-unraveling-its-role-in-advancing-sustainable-technologies",
    title: "The Hidden Power of Manganese: Unraveling its Role in Advancing Sustainable Technologies",
    category: "Industrial Innovation",
    tags: ["Sustainable Tech", "MnO₂", "MnO"],
    readTime: "4 min read",
    image: assetPath("/images/app_glass.jpg"),
    excerpt:
      "How manganese compounds power next-generation batteries, fortify steel production, and drive cleaner industrial technologies worldwide.",
    sections: [
      {
        heading: "Introduction",
        body: "In the dynamic landscape of sustainable technologies, manganese emerges as a silent powerhouse, catalyzing advancements across various industries. Evergreen Manganese's range of high-quality products, including Manganese Di-oxide (MnO2) Powder and Manganese Oxide (MnO) Powder, stands at the forefront of this transformative wave. With a commitment to excellence since 1992, Evergreen Manganese is redefining the role of manganese compounds in powering batteries, fortifying steel production, and contributing to environmental sustainability.",
      },
      {
        heading: "Benefits",
        body: "Manganese Di-oxide Powder and Manganese Oxide Powder, key players in Evergreen's product lineup, offer unparalleled benefits. These compounds are instrumental in prolonging battery life, enhancing energy storage efficiency, and promoting the durability of steel products. The consistent quality of Evergreen's manganese products ensures optimal performance in various applications, providing a competitive edge to industries embracing sustainability.",
      },
      {
        heading: "Market Opportunities",
        body: "As the global push for sustainable technologies intensifies, the market opportunities for manganese-based products are expanding. Evergreen Minerals is strategically positioned to meet the rising demand, offering reliable and innovative solutions to industries at the forefront of technological evolution. The versatility of manganese compounds opens doors to new applications, presenting a promising landscape for businesses and industries seeking to integrate sustainable practices.",
      },
      {
        heading: "Ease of Trade with Evergreen Minerals",
        body: "Navigating the trade landscape with Evergreen Minerals is a seamless experience. Our customer-centric approach, streamlined processes, and flexible packaging options, such as 25 kg bags or customizable bulk packaging, ensure convenience for our partners. With a commitment to meeting diverse industrial needs, Evergreen Minerals facilitates ease of trade, fostering long-term collaborations.",
      },
      {
        heading: "Quality and Assurance",
        body: "Evergreen Minerals takes pride in upholding the highest standards of quality and assurance. Manganese Di-oxide and Manganese Oxide undergo a meticulous manufacturing process, sourced from premium manganese ore. This ensures that our products consistently meet and exceed industry standards, providing our clients with a reliable source for their manganese needs.",
      },
    ],
    ctaParagraph:
      "Elevate your industry standards with Evergreen Minerals. Explore the hidden power of manganese and its transformative role in sustainable technologies. Whether you're in battery manufacturing or steel production, Evergreen Minerals is your trusted partner for high-quality manganese compounds.",
  },
];

export const DISCLAIMER_DATA = {
  intro:
    "The information on this site is intended to be used for general information only. Although we strive to provide accurate and up-to-date information, we do not make any express or implied warranty, whether implied or not, about the accuracy, completeness, reliability, adequacy, or availability of the website or any information, product, service, or graphics on this site for any purpose whatsoever. Therefore, any reliance on this site is entirely at your risk.",
  sections: [
    {
      number: "01",
      title: "Information Accuracy",
      content:
        "All content published on this website is provided for general informational purposes only. Evergreen Manganese & Minerals Industries Pvt. Ltd. makes no representations or warranties of any kind regarding accuracy, completeness, reliability, or suitability, and reserves the right to update, modify, or remove content at any time without prior notice.",
    },
    {
      number: "02",
      title: "Professional Advice",
      content:
        "Nothing on this website constitutes professional, technical, investment, or regulatory compliance advice. Industrial buyers and visitors should consult qualified technical experts and verify official batch Certificates of Analysis (COA) prior to commercial application, and bear sole responsibility for decisions made based on website material.",
    },
    {
      number: "03",
      title: "Limitation of Liability",
      content:
        "In no event will Evergreen Manganese & Minerals Industries Pvt. Ltd. or its associates be liable for any direct, indirect, incidental, special, or consequential damages, or any loss of profits, revenue, data, or goodwill arising out of or in connection with the use of this website. Users agree to indemnify and hold Evergreen harmless against claims arising from misuse.",
    },
    {
      number: "04",
      title: "External Links",
      content:
        "Through this website you may be able to link to other websites which are not under the control of Evergreen Manganese & Minerals Industries Pvt. Ltd. External links are provided strictly for convenience without endorsement or warranty, and are accessed entirely at the user's own risk.",
    },
    {
      number: "05",
      title: "Copyright and Intellectual Property",
      content:
        "All website text, branding, technical photography, graphics, and assets are the exclusive intellectual property of Evergreen Manganese & Minerals Industries Pvt. Ltd. Personal, non-commercial viewing or printing is permitted only without modification and with all copyright notices retained.",
    },
    {
      number: "06",
      title: "Usage Policy",
      content:
        "By accessing this site, you agree to abide by our acceptable usage standards:",
      bullets: [
        "Use website content for personal or legitimate commercial evaluation only.",
        "Do not reproduce, republish, or redistribute proprietary content without written authorization.",
        "Do not attempt hacking, automated data scraping, or disruption of site infrastructure.",
        "Do not use this website for any illegal, harmful, or unethical purpose.",
        "Do not attempt unauthorized access to servers, databases, or connected networks.",
        "Comply with all applicable local, national, and international laws and regulations.",
      ],
    },
    {
      number: "07",
      title: "Governing Law",
      content:
        "This disclaimer and any disputes arising out of or related to the use of this website shall be governed by and construed in accordance with the laws of India, subject to the exclusive jurisdiction of the competent courts in India.",
    },
    {
      number: "08",
      title: "Changes to Disclaimer",
      content:
        "Evergreen Manganese & Minerals Industries Pvt. Ltd. reserves the right to revise or update this disclaimer at any time without prior notice. Continued use of the website following any changes constitutes acceptance of the updated terms.",
    },
    {
      number: "09",
      title: "Contact Information",
      content:
        "For any questions regarding this disclaimer, please contact Evergreen Manganese & Minerals Industries Pvt. Ltd., Brijdhaam Apartment, Chhapru Nagar Square, Central Avenue Road, Nagpur, Maharashtra - 440008, India · Email: sales@evergreenpl.com · Phone: +91-9373162747.",
    },
  ],
};

export const POLICIES_DATA = {
  intro:
    "Evergreen Manganese & Minerals Industries Pvt. Ltd. is one of the leading manufacturers of high-quality, industry-standard manganese products. We are committed to excellence, sustainability, and community empowerment since our establishment in 1992.",
  pillars: [
    {
      code: "POL-01",
      title: "Quality Assurance & ISO 9001:2015 Policy",
      summary:
        "Every manganese lot is manufactured under standardized ISO 9001:2015 workflows with raw-ore assay verification, controlled thermal reduction, closed-circuit milling, and batch Certificates of Analysis prior to dispatch.",
      points: [
        "Strict incoming pyrolusite ore inspection and elemental assay grading",
        "In-house wet-chemical testing for Mn purity, moisture, and mesh distribution",
        "Full lot-to-bag traceability for domestic and international shipments",
      ],
    },
    {
      code: "POL-02",
      title: "Feed Safety, WHO-GMP & FAMI-QS Compliance",
      summary:
        "Our specialty feed and chemical processing units adhere to WHO-GMP, NON-GMO, and FAMI-QS Version 6 (Category K) standards to guarantee contamination-free trace mineral nutrition.",
      points: [
        "Audited feed-safety protocols certified under FAMI-QS (ID: FAMI-2174)",
        "Heavy-metal and dioxin screening for poultry and livestock feed premixes",
        "Moisture-barrier HDPE and bulk packaging preventing cross-contamination",
      ],
    },
    {
      code: "POL-03",
      title: "Environmental & Sustainability Policy",
      summary:
        "We operate eco-conscious production processes designed to minimize emissions, optimize kiln thermal efficiency, and support long-term ecological balance across Nagpur and Central India.",
      points: [
        "Dust-controlled milling and enclosed material handling systems",
        "Responsible resource utilization across our 50MT rotary kiln operations",
        "Active community support for local schools, healthcare, and conservation projects",
      ],
    },
    {
      code: "POL-04",
      title: "Commercial Trade, Export & Privacy Policy",
      summary:
        "We maintain transparent commercial communication, reliable domestic and international shipping schedules, and strict confidentiality for all client enquiry and specification records.",
      points: [
        "Client contact details and bulk specifications are used solely for order fulfillment and technical support",
        "Export documentation support including COA, packing lists, and compliance certificates",
        "Responsive commercial desk via sales@evergreenpl.com and +91-9373162747",
      ],
    },
  ],
};

export const FULL_CONTACT_INFO = {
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
  emails: [
    { label: "Sales & Bulk Enquiries", address: "sales@evergreenpl.com" },
    { label: "General Information", address: "info@evergreenpl.com" },
    { label: "Accounts & Billing", address: "accounts@evergreenpl.com" },
  ],
  whatsappUrl:
    "https://wa.me/919373162747?text=Hello%20Evergreen%20Minerals%2C%20I%20am%20interested%20in%20your%20manganese%20products.",
};
