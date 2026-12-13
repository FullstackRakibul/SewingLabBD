export type GarmentCategory =
  | "All"
  | "Knitwear"
  | "Woven & Denim"
  | "Outerwear & Tech"
  | "Activewear"
  | "Workwear & Uniforms";

export interface CatalogItem {
  id: string;
  styleCode: string;
  name: string;
  category: Exclude<GarmentCategory, "All">;
  fabric: string;
  gsm: string;
  moq: number;
  fobRange: string;
  leadTimeDays: string;
  sizes: string;
  colorways: string[];
  certifications: string[];
  image?: string;
  imageAlt: string;
  silhouetteType: "hoodie" | "tee" | "jacket" | "shirt" | "trouser" | "vest";
  description: string;
}

export interface SupplierFactory {
  id: string;
  name: string;
  zone: "Gazipur" | "Ashulia" | "Narayanganj" | "Savar" | "Uttara";
  specialty: string;
  lines: number;
  monthlyCapacity: string;
  minOrderQty: number;
  leadTime: string;
  certifications: string[];
  availability: "Open Capacity" | "Limited Slots" | "Booked Q1";
  auditScore: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Studio" | "Production" | "Quality Lab" | "Apparel";
  caption: string;
  location: string;
  image: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
}

export const STUDIO_IMAGES = {
  heroAtelier: "/src/assets/images/hero_garment_atelier_1797092103731.jpg",
  knitwearHoodie: "/src/assets/images/catalog_knitwear_hoodie_1797092103307.jpg",
  wovenDenim: "/src/assets/images/catalog_woven_denim_1797092104257.jpg",
  outerwearTech: "/src/assets/images/catalog_outerwear_tech_1797092104086.jpg",
  factoryFloor: "/src/assets/images/factory_production_floor_1797092104619.jpg",
  qualityLab: "/src/assets/images/quality_lab_inspection_1797092105893.jpg",
} as const;

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "sl-kn-01",
    styleCode: "SL-KN-420",
    name: "Heavyweight Boxy Fleece Hoodie",
    category: "Knitwear",
    fabric: "100% Combed Organic Cotton 3-Thread Fleece",
    gsm: "420 GSM",
    moq: 500,
    fobRange: "$9.80 – $11.40",
    leadTimeDays: "45 Days",
    sizes: "XS – 3XL",
    colorways: ["Obsidian Black", "Chalk White", "Crimson Red"],
    certifications: ["GOTS", "OEKO-TEX 100"],
    image: STUDIO_IMAGES.knitwearHoodie,
    imageAlt: "Heavyweight black, red, and white cotton hoodies and sweatshirts on rack",
    silhouetteType: "hoodie",
    description:
      "Double-lined hood, 2x2 ribbed cuffs and hem, zero-torque enzyme wash, and high-density flatlock seams engineered for European streetwear programs.",
  },
  {
    id: "sl-wv-02",
    styleCode: "SL-WV-145",
    name: "Selvedge Rigid Denim Trucker Jacket",
    category: "Woven & Denim",
    fabric: "100% Cotton Rope-Dyed Indigo Twill",
    gsm: "390 GSM (11.5 oz)",
    moq: 400,
    fobRange: "$13.50 – $16.20",
    leadTimeDays: "55 Days",
    sizes: "S – 2XL",
    colorways: ["Raw Indigo", "Jet Black", "Stone Rinse"],
    certifications: ["BSCI", "ZDHC Effluent"],
    image: STUDIO_IMAGES.wovenDenim,
    imageAlt: "Structured raw denim jacket, crisp white oxford shirt, and twill chinos on matte black hangers",
    silhouetteType: "jacket",
    description:
      "Felled shoulder seams, custom brass tack buttons, bar-tacked chest pockets, and ozone finishing for reduced water consumption.",
  },
  {
    id: "sl-ot-03",
    styleCode: "SL-OT-310",
    name: "Seam-Sealed Technical Windbreaker",
    category: "Outerwear & Tech",
    fabric: "100% Recycled Ripstop Nylon + DWR Coating",
    gsm: "135 GSM Shell",
    moq: 600,
    fobRange: "$14.20 – $17.80",
    leadTimeDays: "60 Days",
    sizes: "S – 3XL",
    colorways: ["Matte Black / Red", "Carbon / White"],
    certifications: ["GRS Recycled", "WRAP"],
    image: STUDIO_IMAGES.outerwearTech,
    imageAlt: "Monochrome technical padded vest, windbreaker jacket, and track pullover with crimson seam accents",
    silhouetteType: "jacket",
    description:
      "3,000mm waterproof breathable membrane, bonded YKK reverse-coil zippers, laser-perforated underarm vents, and packable storm hood.",
  },
  {
    id: "sl-kn-04",
    styleCode: "SL-KN-240",
    name: "Drop-Shoulder Combed Jersey Tee",
    category: "Knitwear",
    fabric: "100% Ring-Spun Combed Cotton Single Jersey",
    gsm: "240 GSM",
    moq: 800,
    fobRange: "$3.45 – $4.30",
    leadTimeDays: "35 Days",
    sizes: "XS – 3XL",
    colorways: ["Optic White", "Jet Black", "Signal Red"],
    certifications: ["OEKO-TEX 100", "BCI Cotton"],
    image: STUDIO_IMAGES.knitwearHoodie,
    imageAlt: "Combed jersey t-shirts and heavyweight fleece knitwear program",
    silhouetteType: "tee",
    description:
      "Bio-polished compact yarn, 2.5cm thick lycra rib collar, twin-needle shoulder tape, and pre-shrunk reactive dyeing.",
  },
  {
    id: "sl-wv-05",
    styleCode: "SL-WV-180",
    name: "Garment-Dyed Oxford Button-Down",
    category: "Woven & Denim",
    fabric: "100% Two-Ply Long Staple Cotton Oxford",
    gsm: "180 GSM",
    moq: 500,
    fobRange: "$6.90 – $8.50",
    leadTimeDays: "45 Days",
    sizes: "S – 2XL",
    colorways: ["Chalk White", "Slate Blue", "Pitch Black"],
    certifications: ["SEDEX", "OEKO-TEX 100"],
    image: STUDIO_IMAGES.wovenDenim,
    imageAlt: "Tailored woven oxford shirts and structured chinos",
    silhouetteType: "shirt",
    description:
      "Single-needle 22 SPI side construction, mother-of-pearl resin buttons, back box pleat, and soft silicone garment rinse.",
  },
  {
    id: "sl-ot-06",
    styleCode: "SL-OT-280",
    name: "Baffled Thermal Puffer Gilet",
    category: "Outerwear & Tech",
    fabric: "Nylon Matte Taffeta + Sorona Bio-Fill",
    gsm: "280 GSM Fill",
    moq: 500,
    fobRange: "$11.90 – $14.60",
    leadTimeDays: "55 Days",
    sizes: "S – 2XL",
    colorways: ["Obsidian / Red Trim", "All Black"],
    certifications: ["BSCI", "OEKO-TEX 100"],
    image: STUDIO_IMAGES.outerwearTech,
    imageAlt: "Black quilted thermal puffer vest with crimson zip trim",
    silhouetteType: "vest",
    description:
      "Down-proof calendered shell, storm-flap stand collar, fleece-lined handwarmer pockets, and durable contrast binding.",
  },
  {
    id: "sl-ac-07",
    styleCode: "SL-AC-260",
    name: "Interlock Quarter-Zip Training Top",
    category: "Activewear",
    fabric: "82% Recycled Polyester / 18% Elastane",
    gsm: "260 GSM",
    moq: 600,
    fobRange: "$7.20 – $9.10",
    leadTimeDays: "45 Days",
    sizes: "XS – 2XL",
    colorways: ["Black / Crimson", "Graphite / White"],
    certifications: ["GRS Recycled", "BSCI"],
    silhouetteType: "hoodie",
    imageAlt: "Technical quarter-zip interlock activewear silhouette",
    description:
      "4-way stretch moisture-wicking interlock knit with thumbhole cuffs, flatlock anti-chafe seams, and reflective heat-transfer branding.",
  },
  {
    id: "sl-wk-08",
    styleCode: "SL-WK-295",
    name: "Reinforced Utility Chino Trouser",
    category: "Workwear & Uniforms",
    fabric: "98% Cotton Twill / 2% Elastane Rip-Resist",
    gsm: "295 GSM",
    moq: 600,
    fobRange: "$8.40 – $10.20",
    leadTimeDays: "50 Days",
    sizes: "28 – 40",
    colorways: ["Pitch Black", "Sand Khaki", "Charcoal"],
    certifications: ["WRAP", "ISO 9001"],
    silhouetteType: "trouser",
    imageAlt: "Reinforced cotton twill utility trousers technical spec",
    description:
      "Triple-stitched rise and outseam, heavy duty YKK brass zip fly, Cordura-reinforced pocket bags, and industrial laundry rating.",
  },
];

export const SUPPLIER_FACTORIES: SupplierFactory[] = [
  {
    id: "fac-01",
    name: "Apex Composite Knitwear Ltd.",
    zone: "Gazipur",
    specialty: "Circular Knit, Heavy Fleece, & Jersey Programs",
    lines: 24,
    monthlyCapacity: "320,000 pcs",
    minOrderQty: 500,
    leadTime: "35 – 45 Days",
    certifications: ["LEED Platinum", "GOTS", "OEKO-TEX 100", "BSCI"],
    availability: "Open Capacity",
    auditScore: "98.4%",
  },
  {
    id: "fac-02",
    name: "Dhaka Heritage Denim & Washing",
    zone: "Ashulia",
    specialty: "Selvedge Denim, Chinos & Laser/Ozone Finishing",
    lines: 18,
    monthlyCapacity: "190,000 pcs",
    minOrderQty: 400,
    leadTime: "45 – 55 Days",
    certifications: ["LEED Gold", "ZDHC", "SEDEX", "WRAP"],
    availability: "Open Capacity",
    auditScore: "96.8%",
  },
  {
    id: "fac-03",
    name: "Northstar Technical Outerwear",
    zone: "Savar",
    specialty: "Seam-Sealed Jackets, Puffers & Bonded Shells",
    lines: 14,
    monthlyCapacity: "110,000 pcs",
    minOrderQty: 500,
    leadTime: "55 – 65 Days",
    certifications: ["GRS", "BSCI", "ISO 9001"],
    availability: "Limited Slots",
    auditScore: "95.9%",
  },
  {
    id: "fac-04",
    name: "Meghna Fine Woven Apparels",
    zone: "Narayanganj",
    specialty: "Yarn-Dyed Shirts, Poplin, & Tailored Bottoms",
    lines: 16,
    monthlyCapacity: "165,000 pcs",
    minOrderQty: 500,
    leadTime: "45 Days",
    certifications: ["SEDEX", "OEKO-TEX 100", "Accord Verified"],
    availability: "Open Capacity",
    auditScore: "97.2%",
  },
  {
    id: "fac-05",
    name: "Uttara Rapid Sampling & Micro-Batch",
    zone: "Uttara",
    specialty: "Proto Samples, SMS Salesman Sets & Capsule Runs",
    lines: 4,
    monthlyCapacity: "18,000 pcs",
    minOrderQty: 150,
    leadTime: "10 – 18 Days",
    certifications: ["ISO 9001", "OEKO-TEX 100"],
    availability: "Open Capacity",
    auditScore: "99.1%",
  },
];

export const SERVICES_LIST: ServiceOffering[] = [
  {
    number: "01",
    title: "Tech Pack Engineering & Proto Sampling",
    summary:
      "Rapid pattern drafting, grading, and physical proto sample execution directly at our Uttara sampling studio.",
    deliverables: [
      "CAD pattern grading & consumption optimization",
      "Fit, PP, and Salesman (SMS) sample dispatch via DHL/FedEx",
      "Fabric GSM, shrinkage, and seam-strength pre-checks",
    ],
    turnaround: "7 – 14 Days",
  },
  {
    number: "02",
    title: "Mill Sourcing & Cost Engineering",
    summary:
      "Direct fabric and trim procurement from vertically integrated Bangladeshi mills and accredited Asian specialty suppliers.",
    deliverables: [
      "Open-costing FOB breakdown within 48 hours",
      "Lab-dip color matching under D65 / TL84 lightboxes",
      "Custom woven labels, YKK trims, and sustainable packaging",
    ],
    turnaround: "48 Hours Costing",
  },
  {
    number: "03",
    title: "Compliant Factory Allocation & WIP Control",
    summary:
      "Strategic line placement across 45+ audited RMG factories in Dhaka, Gazipur, and Ashulia with daily production tracking.",
    deliverables: [
      "Weekly photographic WIP & line-output milestones",
      "Verified BSCI, SEDEX, WRAP, and LEED partner matching",
      "Bottleneck mitigation before ex-factory dates",
    ],
    turnaround: "Real-Time WIP",
  },
  {
    number: "04",
    title: "AQL 2.5 Quality Assurance & Export Logistics",
    summary:
      "Independent in-house QA inspectors stationed on factory floors from cutting to final carton audit and Chattogram port dispatch.",
    deliverables: [
      "100% inline garment checks & AQL 2.5 / 4.0 final inspection",
      "SGS / Intertek third-party lab testing coordination",
      "Full export docs: BL, GSP/REX, CO, and packing lists",
    ],
    turnaround: "Zero-Defect Gate",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Uttara Sampling & Merchandising Studio",
    category: "Studio",
    caption: "Buyers review fit blocks, fabric hand-feel, and capsule colorways in our Dhaka studio.",
    location: "Uttara Sector 11, Dhaka",
    image: STUDIO_IMAGES.heroAtelier,
  },
  {
    id: "gal-02",
    title: "Combed Fleece & Heavy Jersey Line",
    category: "Apparel",
    caption: "420 GSM organic cotton fleece hoodies and 240 GSM jersey tees prepared for EU export.",
    location: "Gazipur Knit Unit",
    image: STUDIO_IMAGES.knitwearHoodie,
  },
  {
    id: "gal-03",
    title: "LEED-Certified Sewing Floor Operations",
    category: "Production",
    caption: "Organized single-needle and overlock production lines operating under strict social compliance.",
    location: "Ashulia Industrial Zone",
    image: STUDIO_IMAGES.factoryFloor,
  },
  {
    id: "gal-04",
    title: "Woven Oxford & Selvedge Denim Program",
    category: "Apparel",
    caption: "Structured indigo denim jackets, yarn-dyed oxford shirts, and enzyme-washed chinos.",
    location: "Narayanganj Woven Hub",
    image: STUDIO_IMAGES.wovenDenim,
  },
  {
    id: "gal-05",
    title: "Textile Colorfastness & GSM Lab Table",
    category: "Quality Lab",
    caption: "Pantone TCX shade verification, thread-count loupe checks, and dimensional stability testing.",
    location: "Sewing Lab QA Desk, Uttara",
    image: STUDIO_IMAGES.qualityLab,
  },
  {
    id: "gal-06",
    title: "Technical Outerwear & Seam-Sealed Shells",
    category: "Apparel",
    caption: "Water-resistant windbreakers, insulated vests, and high-visibility trim integrations.",
    location: "Savar Technical Plant",
    image: STUDIO_IMAGES.outerwearTech,
  },
];
