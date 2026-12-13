import { useEffect, useRef, useState } from "react";
import { Menu, ArrowUpRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { menuConfig, topBarNavItems } from "@/data/menu";
import { STUDIO_IMAGES } from "@/data/apparelData";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ThemeCustomizer } from "@/components/layout/ThemeCustomizer";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  currentRoute: PageRoute;
  activeDivision?: ProductDivision;
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function SiteHeader({
  currentRoute,
  activeDivision,
  onNavigate,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNav = (route: PageRoute, division?: ProductDivision) => {
    onNavigate(route, division);
    setProductsMenuOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 md:h-16 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
      {/* Sewing & Fashion Atmospheric Header Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={STUDIO_IMAGES.factoryFloor}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-25 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/94 backdrop-blur-[2px] dark:from-[#0A0A0A]/95 dark:via-[#0A0A0A]/85 dark:to-[#0A0A0A]/94" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          aria-label="Sewing Lab Home"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm cursor-pointer"
        >
          <BrandLogo variant="light" className="dark:rounded-sm dark:bg-white dark:px-2 dark:py-0.5" />
        </button>

        {/* Zone 2: 5 Single-line Nav Links (with Products Dropdown) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {topBarNavItems.map((item) => {
            const isActive = currentRoute === item.id;
            const hasChildren = Boolean(item.children?.length);

            if (hasChildren && item.children) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProductsMenuOpen(true)}
                  onMouseLeave={() => setProductsMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={productsMenuOpen}
                    onClick={() => {
                      setProductsMenuOpen((prev) => !prev);
                    }}
                    className={cn(
                      "relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                      isActive
                        ? "text-[var(--sl-accent)] font-semibold"
                        : "text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        productsMenuOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--sl-accent)] transition-transform duration-150 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </button>

                  {productsMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Product divisions"
                      className="absolute left-0 top-full pt-2 w-60 z-50"
                    >
                      <div className="overflow-hidden rounded-md border border-neutral-200 bg-white shadow-lg py-1 dark:border-neutral-800 dark:bg-[#141414]">
                        {item.children.map((sub) => {
                          const isSubActive =
                            currentRoute === "products" &&
                            activeDivision === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              role="menuitem"
                              onClick={() => handleNav("products", sub.id)}
                              className={cn(
                                "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors cursor-pointer",
                                isSubActive
                                  ? "bg-[#2D3136] text-white font-medium"
                                  : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
                              )}
                            >
                              <span className="whitespace-nowrap">
                                {sub.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                  isActive
                    ? "text-neutral-950 dark:text-white"
                    : "text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--sl-accent)] transition-transform duration-150 origin-left",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Studio Settings + Primary CTA (Desktop) / Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeCustomizer />

          <div className="hidden md:block">
            <Button
              size="sm"
              onClick={() => handleNav(menuConfig.ctaAction.route)}
            >
              {menuConfig.ctaAction.label}
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="h-9 w-9 border-neutral-300 dark:border-neutral-700"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex flex-col justify-between overflow-y-auto bg-white dark:bg-[#0A0A0A]"
              >
                <div>
                  <SheetHeader className="border-b border-neutral-200 pb-4 dark:border-neutral-800">
                    <SheetTitle className="flex items-center">
                      <BrandLogo variant="light" className="dark:rounded-sm dark:bg-white dark:px-2 dark:py-0.5" />
                    </SheetTitle>
                    <SheetDescription className="text-xs text-neutral-500 dark:text-neutral-400">
                      {menuConfig.company.location}
                    </SheetDescription>
                  </SheetHeader>

                  <nav
                    aria-label="Mobile navigation"
                    className="mt-5 flex flex-col gap-1"
                  >
                    {menuConfig.primaryNav.map((item) => {
                      const isActive = currentRoute === item.id;
                      const hasChildren = Boolean(item.children?.length);

                      if (hasChildren && item.children) {
                        return (
                          <div key={item.id} className="space-y-1">
                            <button
                              type="button"
                              onClick={() =>
                                setMobileProductsExpanded((prev) => !prev)
                              }
                              className={cn(
                                "flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-base font-medium transition-colors min-h-[44px] cursor-pointer",
                                isActive
                                  ? "text-[var(--sl-accent)] bg-neutral-100 font-semibold dark:bg-neutral-900"
                                  : "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
                              )}
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform",
                                  mobileProductsExpanded && "rotate-180"
                                )}
                              />
                            </button>

                            {mobileProductsExpanded && (
                              <div className="ml-3 flex flex-col gap-0.5 border-l border-neutral-200 pl-3 dark:border-neutral-800">
                                {item.children.map((sub) => {
                                  const isSubActive =
                                    currentRoute === "products" &&
                                    activeDivision === sub.id;
                                  return (
                                    <button
                                      key={sub.id}
                                      type="button"
                                      onClick={() =>
                                        handleNav("products", sub.id)
                                      }
                                      className={cn(
                                        "rounded-md px-3 py-2 text-left text-sm transition-colors min-h-[40px] cursor-pointer",
                                        isSubActive
                                          ? "bg-[#2D3136] text-white font-medium"
                                          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                                      )}
                                    >
                                      {sub.label}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNav(item.id)}
                          className={cn(
                            "flex items-center justify-between rounded-md px-3 py-3 text-left text-base font-medium transition-colors min-h-[44px] cursor-pointer",
                            isActive
                              ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                              : "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
                          )}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--sl-accent)]" />
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-5 space-y-3 dark:border-neutral-800">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
                    <p className="font-medium text-neutral-900 dark:text-white">
                      {menuConfig.company.name}
                    </p>
                    <p>{menuConfig.company.phone}</p>
                    <p>{menuConfig.company.email}</p>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => handleNav("contact")}
                  >
                    Request Sourcing Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
