import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, FileText, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { ApparelImage } from "@/components/common/ApparelImage";
import { PageBanner } from "@/components/common/PageBanner";
import {
  CATALOG_ITEMS,
  STUDIO_IMAGES,
  type CatalogItem,
  type GarmentCategory,
} from "@/data/apparelData";
import { cn } from "@/lib/utils";

interface CatalogPageProps {
  onInspectItem: (item: CatalogItem) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  onOpenDrawer: () => void;
  inquiryIds: string[];
}

const CATEGORIES: GarmentCategory[] = [
  "All",
  "Knitwear",
  "Woven & Denim",
  "Outerwear & Tech",
  "Activewear",
  "Workwear & Uniforms",
];

export function CatalogPage({
  onInspectItem,
  onAddToInquiry,
  onOpenDrawer,
  inquiryIds,
}: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GarmentCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxMoq, setMaxMoq] = useState<"all" | "500" | "600">("all");

  const filteredItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.styleCode.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMoq =
        maxMoq === "all" || item.moq <= Number(maxMoq);
      return matchesCat && matchesQuery && matchesMoq;
    });
  }, [selectedCategory, searchQuery, maxMoq]);

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <PageBanner
        image={STUDIO_IMAGES.knitwearHoodie}
        imageAlt="Garment specification catalog apparel rack"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <Typography variant="kicker">Apparel Program Catalog</Typography>
            <Typography as="h1" variant="h1" className="text-white">
              Export-Ready Garment Specifications
            </Typography>
            <Typography variant="body" className="text-neutral-200">
              Browse core knit, woven, denim, and outerwear silhouettes
              manufactured with verified Bangladeshi mills. Inspect tech specs
              or shortlist styles directly into an RFQ inquiry.
            </Typography>
          </div>

          <Button
            variant="default"
            onClick={onOpenDrawer}
            className="self-start md:self-auto"
          >
            <FileText className="h-4 w-4" />
            RFQ Shortlist ({inquiryIds.length})
          </Button>
        </div>
      </PageBanner>

      {/* Filter Toolbar */}
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search style code, fabric, or garment..."
                aria-label="Search apparel catalog"
                className="pl-9"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
              <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                Max MOQ:
              </span>
              <div className="inline-flex rounded-md bg-neutral-100 p-1 dark:bg-neutral-900">
                {(
                  [
                    { value: "all", label: "Any" },
                    { value: "500", label: "≤ 500" },
                    { value: "600", label: "≤ 600" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setMaxMoq(opt.value)}
                    className={cn(
                      "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                      maxMoq === opt.value
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                        : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Garment categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                    active
                      ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {filteredItems.length === 0 ? (
          <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] py-16 text-center space-y-3 dark:border-neutral-800 dark:bg-[#141414]">
            <p className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
              No matching apparel styles found
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Clear your filters or send a custom tech pack directly to our
              Dhaka sourcing desk.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                setMaxMoq("all");
              }}
            >
              Reset Catalog Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isAdded = inquiryIds.includes(item.id);
              return (
                <Card
                  key={item.id}
                  className="flex flex-col overflow-hidden bg-white dark:bg-[#141414] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="aspect-[4/3] w-full overflow-hidden border-b border-neutral-100 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 text-left cursor-pointer"
                  >
                    <ApparelImage
                      src={item.image}
                      alt={item.imageAlt}
                      silhouetteType={item.silhouetteType}
                      styleCode={item.styleCode}
                    />
                  </button>

                  <CardContent className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                        {item.styleCode} · {item.category} · {item.gsm}
                      </p>
                      <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white leading-snug">
                        {item.name}
                      </h2>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                        {item.fabric}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-3 text-xs tabular-nums">
                        <span className="text-neutral-500 dark:text-neutral-400">
                          MOQ {item.moq} pcs
                        </span>
                        <span className="font-mono font-semibold text-neutral-950 dark:text-white">
                          FOB {item.fobRange}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => onInspectItem(item)}
                        >
                          View Spec
                        </Button>
                        <Button
                          variant={isAdded ? "secondary" : "default"}
                          size="sm"
                          className="flex-1"
                          onClick={() => onAddToInquiry(item)}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Shortlisted
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              Add to RFQ
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
