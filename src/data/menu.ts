import rawMenu from "./menu.json";
import type {
  MenuConfig,
  NavItem,
  PageRoute,
  ProductDivision,
  SubNavItem,
} from "@/types/navigation";

export const menuConfig: MenuConfig = rawMenu as MenuConfig;

export const topBarNavItems: NavItem[] = menuConfig.primaryNav.filter(
  (item) => item.showInTopBar
);

export const mobileDockItems: NavItem[] = menuConfig.primaryNav.filter(
  (item) => item.showInMobileDock
);

export const productDivisions: SubNavItem[] =
  menuConfig.primaryNav.find((item) => item.id === "products")?.children ?? [];

export const routePathMap: Record<PageRoute, string> = {
  home: "/",
  about: "/about",
  sustainability: "/sustainability",
  services: "/services",
  products: "/womenswear",
  catalog: "/catalog",
  suppliers: "/suppliers",
  gallery: "/gallery",
  contact: "/contact",
  terms: "/terms-and-conditions",
};

const DIVISION_IDS: ProductDivision[] = [
  "womenswear",
  "menswear",
  "kids",
  "activewear",
  "home-textiles",
  "denim",
  "knitwear",
  "outerwear-tailoring",
];

export function resolveRouteFromHash(hashOrPath: string): {
  route: PageRoute;
  division?: ProductDivision;
} {
  const cleaned = hashOrPath.replace(/^#/, "").replace(/^\//, "").toLowerCase();

  if (DIVISION_IDS.includes(cleaned as ProductDivision)) {
    return { route: "products", division: cleaned as ProductDivision };
  }

  if (cleaned === "terms-and-conditions" || cleaned === "terms") {
    return { route: "terms" };
  }

  const validRoutes: PageRoute[] = [
    "home",
    "about",
    "sustainability",
    "services",
    "products",
    "catalog",
    "suppliers",
    "gallery",
    "contact",
    "terms",
  ];

  if (validRoutes.includes(cleaned as PageRoute)) {
    return {
      route: cleaned as PageRoute,
      division: cleaned === "products" ? "womenswear" : undefined,
    };
  }

  return { route: "home" };
}
