import { Home, Grid, Factory, Send } from "lucide-react";
import { mobileDockItems } from "@/data/menu";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface MobileQuickDockProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

const iconMap: Record<string, typeof Home> = {
  home: Home,
  products: Grid,
  catalog: Grid,
  suppliers: Factory,
  contact: Send,
};

export function MobileQuickDock({
  currentRoute,
  onNavigate,
}: MobileQuickDockProps) {
  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 h-12 border-t border-neutral-800 bg-[#0A0A0A] text-white md:hidden"
    >
      <div className="grid h-full grid-cols-4">
        {mobileDockItems.map((item) => {
          const Icon = iconMap[item.id] ?? Home;
          const isActive = currentRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onNavigate(
                  item.id,
                  item.id === "products" ? "womenswear" : undefined
                )
              }
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer min-h-[44px]",
                isActive
                  ? "text-[var(--sl-accent)] bg-neutral-900"
                  : "text-neutral-300 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
