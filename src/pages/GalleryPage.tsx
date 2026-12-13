import { useState } from "react";
import { Maximize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Typography } from "@/components/ui/typography";
import { ApparelImage } from "@/components/common/ApparelImage";
import { PageBanner } from "@/components/common/PageBanner";
import {
  GALLERY_ITEMS,
  STUDIO_IMAGES,
  type GalleryItem,
} from "@/data/apparelData";
import { cn } from "@/lib/utils";

type GalleryFilter = "All" | GalleryItem["category"];

const FILTERS: GalleryFilter[] = [
  "All",
  "Studio",
  "Production",
  "Quality Lab",
  "Apparel",
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      <PageBanner
        image={STUDIO_IMAGES.heroAtelier}
        imageAlt="Sewing Lab studio and garment showcase archive"
      >
        <div className="max-w-3xl space-y-3">
          <Typography variant="kicker">Visual Archive</Typography>
          <Typography as="h1" variant="h1" className="text-white">
            Studio, Production Lines &amp; Garment Showcase
          </Typography>
          <Typography variant="lead" className="text-neutral-200">
            Inside our Uttara sampling atelier, LEED-certified sewing floors,
            and finished export apparel programs.
          </Typography>
        </div>
      </PageBanner>

      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-8">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                  active
                    ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-white"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group flex flex-col overflow-hidden rounded-md border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                <ApparelImage src={item.image} alt={item.title} />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 rounded-md bg-black/75 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {item.category} · {item.location}
                </p>
                <h2 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Dialog
        open={Boolean(activePhoto)}
        onOpenChange={(open) => !open && setActivePhoto(null)}
      >
        <DialogContent className="max-w-3xl">
          {activePhoto && (
            <>
              <DialogHeader>
                <DialogTitle>{activePhoto.title}</DialogTitle>
                <DialogDescription>
                  {activePhoto.category} · {activePhoto.location}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                <ApparelImage
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="max-h-[65vh] w-full object-cover"
                />
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {activePhoto.caption}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
