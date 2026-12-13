import { useEffect, useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileQuickDock } from "@/components/layout/MobileQuickDock";
import { InquiryDrawer } from "@/components/layout/InquiryDrawer";
import { ProductSpecDialog } from "@/components/catalog/ProductSpecDialog";
import { Preloader } from "@/components/home/Preloader";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { SustainabilityPage } from "@/pages/SustainabilityPage";
import { ServicesPage } from "@/pages/ServicesPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { CatalogPage } from "@/pages/CatalogPage";
import { SuppliersPage } from "@/pages/SuppliersPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { ContactPage } from "@/pages/ContactPage";
import { TermsPage } from "@/pages/TermsPage";
import { resolveRouteFromHash } from "@/data/menu";
import type { CatalogItem } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";

export function App() {
  const initial = resolveRouteFromHash(window.location.hash || "/");
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [activeDivision, setActiveDivision] = useState<ProductDivision>(
    initial.division ?? "womenswear"
  );
  const [shortlistedItems, setShortlistedItems] = useState<CatalogItem[]>([]);
  const [inspectedItem, setInspectedItem] = useState<CatalogItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [preselectedFactory, setPreselectedFactory] = useState<string | null>(
    null
  );

  useEffect(() => {
    const handleHashChange = () => {
      const resolved = resolveRouteFromHash(window.location.hash || "/");
      setCurrentRoute(resolved.route);
      if (resolved.division) {
        setActiveDivision(resolved.division);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = (route: PageRoute, division?: ProductDivision) => {
    setCurrentRoute(route);
    if (route === "products") {
      const targetDivision = division ?? activeDivision ?? "womenswear";
      setActiveDivision(targetDivision);
      window.location.hash = `#/${targetDivision}`;
    } else {
      window.location.hash = route === "home" ? "" : `#/${route}`;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectDivision = (division: ProductDivision) => {
    setActiveDivision(division);
    window.location.hash = `#/${division}`;
  };

  const toggleShortlistItem = (item: CatalogItem) => {
    setShortlistedItems((prev) => {
      const exists = prev.some((entry) => entry.id === item.id);
      if (exists) {
        return prev.filter((entry) => entry.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const removeShortlistItem = (id: string) => {
    setShortlistedItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const inquiryIds = shortlistedItems.map((item) => item.id);

  return (
    <ThemeProvider>
      <div className="relative flex min-h-screen flex-col bg-white text-neutral-950 dark:bg-[#0A0A0A] dark:text-neutral-50 transition-colors duration-200">
        <Preloader />

        {/* Subtle Filmic Grain Overlay (3% opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[55] opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        <SiteHeader
          currentRoute={currentRoute}
          activeDivision={activeDivision}
          onNavigate={navigate}
        />

        <main className="flex-1 pt-14 md:pt-16">
          {currentRoute === "home" && (
            <HomePage
              onNavigate={navigate}
              onInspectItem={setInspectedItem}
              onAddToInquiry={toggleShortlistItem}
              inquiryIds={inquiryIds}
            />
          )}
          {currentRoute === "about" && <AboutPage onNavigate={navigate} />}
          {currentRoute === "sustainability" && (
            <SustainabilityPage onNavigate={navigate} />
          )}
          {currentRoute === "services" && (
            <ServicesPage onNavigate={navigate} />
          )}
          {currentRoute === "products" && (
            <ProductsPage
              activeDivision={activeDivision}
              onSelectDivision={handleSelectDivision}
              onInspectPiece={setInspectedItem}
              onAddToInquiry={toggleShortlistItem}
              onNavigate={navigate}
              inquiryIds={inquiryIds}
            />
          )}
          {currentRoute === "catalog" && (
            <CatalogPage
              onInspectItem={setInspectedItem}
              onAddToInquiry={toggleShortlistItem}
              onOpenDrawer={() => setDrawerOpen(true)}
              inquiryIds={inquiryIds}
            />
          )}
          {currentRoute === "suppliers" && (
            <SuppliersPage
              onNavigate={navigate}
              onSelectFactoryForInquiry={(factoryName) =>
                setPreselectedFactory(factoryName)
              }
            />
          )}
          {currentRoute === "gallery" && <GalleryPage />}
          {currentRoute === "contact" && (
            <ContactPage
              shortlistedItems={shortlistedItems}
              onRemoveShortlistItem={removeShortlistItem}
              onClearShortlist={() => setShortlistedItems([])}
              preselectedFactory={preselectedFactory}
            />
          )}
          {currentRoute === "terms" && <TermsPage onNavigate={navigate} />}
        </main>

        <SiteFooter onNavigate={navigate} />
        <MobileQuickDock currentRoute={currentRoute} onNavigate={navigate} />

        <InquiryDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          items={shortlistedItems}
          onRemoveItem={removeShortlistItem}
          onProceedToInquiry={navigate}
        />

        <ProductSpecDialog
          item={inspectedItem}
          open={Boolean(inspectedItem)}
          onOpenChange={(open) => !open && setInspectedItem(null)}
          isShortlisted={
            inspectedItem ? inquiryIds.includes(inspectedItem.id) : false
          }
          onToggleShortlist={toggleShortlistItem}
          onNavigate={navigate}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
