export type PageRoute =
  | "home"
  | "about"
  | "sustainability"
  | "services"
  | "products"
  | "catalog"
  | "suppliers"
  | "gallery"
  | "contact"
  | "terms";

export type ProductDivision =
  | "womenswear"
  | "menswear"
  | "kids"
  | "activewear"
  | "home-textiles"
  | "denim"
  | "knitwear"
  | "outerwear-tailoring";

export interface SubNavItem {
  id: ProductDivision;
  label: string;
  path: string;
  description: string;
}

export interface NavItem {
  id: PageRoute;
  label: string;
  path: string;
  description: string;
  showInTopBar: boolean;
  showInMobileDock?: boolean;
  children?: SubNavItem[];
}

export interface FooterLink {
  label: string;
  route: PageRoute;
  division?: ProductDivision;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface CompanyInfo {
  name: string;
  shortBrand: string;
  logoUrl?: string;
  tagline: string;
  location: string;
  address: string;
  ukAddress?: string;
  advisingBank?: string;
  phone: string;
  whatsappUrl: string;
  email: string;
  domain: string;
  hours: string;
}

export interface MenuConfig {
  company: CompanyInfo;
  primaryNav: NavItem[];
  ctaAction: {
    label: string;
    route: PageRoute;
  };
  footerColumns: FooterColumn[];
  certifications: string[];
}
