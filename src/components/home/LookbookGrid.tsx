import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, X, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApparelImage } from "@/components/common/ApparelImage";
import {
  CATALOG_ITEMS,
  STUDIO_IMAGES,
  type CatalogItem,
} from "@/data/apparelData";
import {
  WOMENSWEAR_LOOKBOOK_IMAGE,
  MENSWEAR_LOOKBOOK_IMAGE,
} from "@/data/productsData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface LookbookTile {
  id: string;
  title: string;
  divisionLabel: string;
  division: ProductDivision;
  caption: string;
  image: string;
  /** When the image is a contact sheet, the looks to crop out of it. */
  crops?: SheetCrops;
  spanClass: string;
}

interface SheetCrops {
  sheet: [width: number, height: number];
  size: [width: number, height: number];
  looks: { x: number; y: number; alt: string }[];
}

/** Shows selected looks from a contact sheet edge to edge, without its white gaps. */
function SheetLooks({ src, crops }: { src: string; crops: SheetCrops }) {
  const [w, h] = crops.size;
  return (
    <div className="absolute inset-0 flex gap-px bg-white">
      {crops.looks.map((look) => (
        <svg
          key={`${look.x}-${look.y}`}
          role="img"
          aria-label={look.alt}
          viewBox={`${look.x} ${look.y} ${w} ${h}`}
          preserveAspectRatio="xMidYMin slice"
          className="h-full min-w-0 flex-1"
        >
          <image
            href={src}
            width={crops.sheet[0]}
            height={crops.sheet[1]}
          />
        </svg>
      ))}
    </div>
  );
}

const LOOKBOOK_TILES: LookbookTile[] = [
  {
    id: "lb-womenswear",
    title: "Womenswear Seasonal Edit",
    divisionLabel: "Womenswear",
    division: "womenswear",
    caption: "Casual, formal, leisure, and active jersey with custom prints.",
    image: WOMENSWEAR_LOOKBOOK_IMAGE,
    crops: {
      sheet: [1837, 761],
      size: [181, 318],
      looks: [
        { x: 572, y: 38, alt: "Cream printed hoodie and joggers set" },
        { x: 1512, y: 38, alt: "Striped knit pullover and shorts set" },
        { x: 1512, y: 414, alt: "White button-front shirt dress" },
      ],
    },
    spanClass: "md:col-span-7",
  },
  {
    id: "lb-kids",
    title: "Kids & Youth Collection",
    divisionLabel: "Kids",
    division: "kids",
    caption: "Sustainable, durable jersey, dresses, and baby essentials.",
    image: STUDIO_IMAGES.knitwearHoodie,
    spanClass: "md:col-span-5",
  },
  {
    id: "lb-denim",
    title: "Eco-Dyed Denim & Home Textiles",
    divisionLabel: "Denim",
    division: "denim",
    caption: "Ozone-washed Bangladesh denim & in-house hand-drawn prints.",
    image: STUDIO_IMAGES.wovenDenim,
    spanClass: "md:col-span-5",
  },
  {
    id: "lb-menswear",
    title: "Menswear Capsule Lookbook",
    divisionLabel: "Menswear",
    division: "menswear",
    caption: "Precision menswear spanning polos, chinos, poplin & outerwear.",
    image: MENSWEAR_LOOKBOOK_IMAGE,
    crops: {
      sheet: [1774, 499],
      size: [242, 425],
      looks: [
        { x: 58, y: 32, alt: "Sand polo shirt with white trousers" },
        { x: 996, y: 32, alt: "White linen shirt with beige chinos" },
        { x: 1465, y: 32, alt: "Black bomber jacket with black trousers" },
      ],
    },
    spanClass: "md:col-span-7",
  },
];

const HOME_DIVISIONS_STRIP: {
  id: ProductDivision;
  label: string;
  tag: string;
}[] = [
  { id: "womenswear", label: "Womenswear", tag: "01" },
  { id: "menswear", label: "Menswear", tag: "02" },
  { id: "kids", label: "Kids", tag: "03" },
  { id: "home-textiles", label: "Home Textiles", tag: "04" },
  { id: "outerwear-tailoring", label: "Outwear", tag: "05" },
  { id: "denim", label: "Denim", tag: "06" },
  { id: "activewear", label: "Activewear", tag: "07" },
  { id: "knitwear", label: "Knitwear", tag: "08" },
];

interface LookbookGridProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
  onInspectItem: (item: CatalogItem) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  inquiryIds: string[];
}

export function LookbookGrid({
  onNavigate,
  onInspectItem,
  onAddToInquiry,
  inquiryIds,
}: LookbookGridProps) {
  const [lightboxTile, setLightboxTile] = useState<LookbookTile | null>(null);
  const featuredCatalog = CATALOG_ITEMS.slice(0, 3);

  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-16">
        {/* Part A: Editorial "Our Product" Lookbook Masonry */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
                Our Product
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Crafted Around Real Apparel Construction
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                Our creative designs have their roots in the history of clothing
                manufacturing and construction, and we have a great respect for
                the uniqueness of every consumer and the marketplace.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Button
                variant="outline"
                onClick={() => onNavigate("products", "womenswear")}
              >
                View More
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Interactive 8-Division Switcher Tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {HOME_DIVISIONS_STRIP.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => onNavigate("products", div.id)}
                className="group flex flex-col justify-between rounded-md border border-neutral-200 bg-white p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring hover:border-[var(--sl-accent)] hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-[#161616] cursor-pointer"
              >
                <span className="font-mono text-[11px] text-[var(--sl-accent-text)] tabular-nums">
                  {div.tag}
                </span>
                <div className="mt-3 flex items-center justify-between gap-1">
                  <span className="font-display text-xs font-semibold text-neutral-950 dark:text-white truncate">
                    {div.label}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--sl-accent-text)]" />
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {LOOKBOOK_TILES.map((tile, idx) => (
              <motion.div
                key={tile.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={tile.spanClass}
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-md border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#161616]">
                  <button
                    type="button"
                    onClick={() => setLightboxTile(tile)}
                    aria-label={`View ${tile.title}`}
                    className={cn(
                      "relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                      // The wide tile sets the row height; its neighbour fills it.
                      !tile.crops && "md:aspect-auto md:flex-1"
                    )}
                  >
                    {tile.crops ? (
                      <SheetLooks src={tile.image} crops={tile.crops} />
                    ) : (
                      <img
                        src={tile.image}
                        alt={tile.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="pointer-events-none absolute right-4 top-4 rounded-sm bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] tracking-widest text-white opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
                      VIEW
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-4 border-t border-neutral-100 px-5 py-4 dark:border-neutral-800">
                    <div>
                      <p className="font-mono text-[11px] text-[var(--sl-accent-text)] uppercase">
                        {tile.divisionLabel}
                      </p>
                      <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {tile.title}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        {tile.caption}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onNavigate("products", tile.division)}
                      className="shrink-0"
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part B: Core Export Spec Programs */}
        <div className="space-y-6 border-t border-neutral-200 pt-12 dark:border-neutral-800">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
                Technical Specifications
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                Core Export Apparel Programs
              </h3>
            </div>
            <Button variant="link" onClick={() => onNavigate("catalog")}>
              View Full Spec Catalog
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredCatalog.map((item) => {
              const isAdded = inquiryIds.includes(item.id);
              return (
                <Card
                  key={item.id}
                  className="flex flex-col overflow-hidden bg-white dark:bg-[#161616] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 text-left cursor-pointer"
                  >
                    <ApparelImage
                      src={item.image}
                      alt={item.imageAlt}
                      silhouetteType={item.silhouetteType}
                      styleCode={item.styleCode}
                    />
                  </button>

                  <CardContent className="flex flex-1 flex-col justify-between space-y-4 p-5">
                    <div className="space-y-1.5">
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                        {item.category} · {item.gsm} · MOQ {item.moq}
                      </p>
                      <h4 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {item.name}
                      </h4>
                      <p className="font-mono text-xs text-neutral-700 dark:text-neutral-300 tabular-nums">
                        Target FOB {item.fobRange} / pc
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => onInspectItem(item)}
                      >
                        Spec Sheet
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
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <Dialog
        open={Boolean(lightboxTile)}
        onOpenChange={(open) => !open && setLightboxTile(null)}
      >
        <DialogContent className="max-w-4xl bg-white dark:bg-[#141414] p-0 overflow-hidden">
          {lightboxTile && (
            <div>
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4 dark:border-neutral-800">
                <div>
                  <p className="font-mono text-xs text-[var(--sl-accent-text)] uppercase">
                    {lightboxTile.divisionLabel}
                  </p>
                  <DialogTitle className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                    {lightboxTile.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-neutral-500 dark:text-neutral-400">
                    {lightboxTile.caption}
                  </DialogDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxTile(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="bg-neutral-100 dark:bg-neutral-900 p-4">
                <img
                  src={lightboxTile.image}
                  alt={lightboxTile.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[65vh] w-auto object-contain rounded-sm"
                />
              </div>
              <div className="flex items-center justify-end gap-3 border-t border-neutral-200 px-6 py-4 dark:border-neutral-800">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLightboxTile(null)}
                >
                  Close
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const div = lightboxTile.division;
                    setLightboxTile(null);
                    onNavigate("products", div);
                  }}
                >
                  View {lightboxTile.divisionLabel} Styles
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
