export interface CertificationBadge {
  id: string;
  name: string;
  scope: string;
  imageUrl: string;
}

export const CERTIFICATION_BADGES: CertificationBadge[] = [
  {
    id: "oeko-tex",
    name: "OEKO-TEX Standard 100",
    scope: "Chemical Safety & Textile Testing",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/t_oeko-tex-standart-1008518.jpg",
  },
  {
    id: "slf",
    name: "Sustainable Leather Foundation",
    scope: "Responsible Tannery Governance",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/slf.jpg",
  },
  {
    id: "sedex",
    name: "Sedex",
    scope: "Ethical Trade & SMETA Audits",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/Sedex-1024x724.png",
  },
  {
    id: "wrap",
    name: "WRAP Certified",
    scope: "Lawful & Safe Apparel Production",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/pngegg.png",
  },
  {
    id: "ocs",
    name: "Organic 100 Content Standard",
    scope: "Verified Organic Fiber Content",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/OCS.png",
  },
  {
    id: "nirapon",
    name: "Nirapon",
    scope: "Bangladesh Fire & Structural Safety",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/Nirapon.jpg",
  },
  {
    id: "pact",
    name: "PaCT",
    scope: "Partnership for Cleaner Textile",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/images.png",
  },
  {
    id: "bci",
    name: "Better Cotton Initiative (BCI)",
    scope: "Responsible Cotton Farming",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/bci.png",
  },
  {
    id: "ics",
    name: "ICS",
    scope: "Initiative for Compliance & Sustainability",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/ICS_Logotypes_Couleur_desktop.png",
  },
  {
    id: "higg",
    name: "Higg Index",
    scope: "Environmental & Social Impact Scoring",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/higg-index7135.jpg",
  },
  {
    id: "gots",
    name: "GOTS Organic",
    scope: "Global Organic Textile Standard",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/gots-logo.png",
  },
  {
    id: "scan",
    name: "SCAN Audit",
    scope: "Supplier Compliance Audit Network",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/2021-Factory-Audit-SCAN-Audit-1.jpg",
  },
  {
    id: "bsci",
    name: "amfori BSCI",
    scope: "Trade With Purpose Social Compliance",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/1600926536592-1024x312.png",
  },
  {
    id: "ctpat",
    name: "CTPAT",
    scope: "Supply Chain Cargo Security",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/ctpat-logo-1-1536x341-1-1024x227.png",
  },
  {
    id: "zdhc",
    name: "ZDHC",
    scope: "Zero Discharge of Hazardous Chemicals",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/image-0.png",
  },
  {
    id: "rsc",
    name: "RSC",
    scope: "RMG Sustainability Council",
    imageUrl:
      "https://sewinglabapparel.com/wp-content/uploads/2024/07/rsc--1024x214.png",
  },
];

export const SUSTAINABLE_MATERIALS: string[] = [
  "Belgian Linen",
  "FSC / Ecovera / Eco Liva Viscose",
  "BCI & Organic Cotton",
  "Recycled Cotton",
  "Tencel & RE-FIBRA Tencel",
  "Recycled Poly",
  "Hemp",
  "Bamboo",
  "Sustainable Denim",
  "Low Impact EIM washing",
  "Special Finishes – Health Care & Protective Finishes",
  "FSC wood",
  "LWG leather",
  "CMiA Cotton",
  "Sustainable packaging solutions such as corn starch packaging among others",
];

export const SUSTAINABLE_CLOTHING_OFFERS: string[] = [
  "Sustainable Cotton – Organic, BCI, Re-cycled",
  "Sustainable Viscose – EcoVero, LivaEco, FSC certified, Dope Dyed",
  "Tencel & RE-FIBRA Tencel",
  "Recycled Polyester",
  "Hemp",
  "Sustainable Denim",
  "Herbal dyes",
  "Special Finishes – protective & health care finishes",
  "Upcycling initiatives by Sewinglabbd",
];
