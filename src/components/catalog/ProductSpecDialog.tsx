import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApparelImage } from "@/components/common/ApparelImage";
import type { CatalogItem } from "@/data/apparelData";
import type { PageRoute } from "@/types/navigation";

interface ProductSpecDialogProps {
  item: CatalogItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isShortlisted: boolean;
  onToggleShortlist: (item: CatalogItem) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ProductSpecDialog({
  item,
  open,
  onOpenChange,
  isShortlisted,
  onToggleShortlist,
  onNavigate,
}: ProductSpecDialogProps) {
  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <p className="font-mono text-xs text-[var(--sl-accent)] tabular-nums">
            {item.styleCode} · {item.category}
          </p>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>{item.description}</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <ApparelImage
                src={item.image}
                alt={item.imageAlt}
                silhouetteType={item.silhouetteType}
                styleCode={item.styleCode}
              />
            </div>
          </div>

          <div className="space-y-4 md:col-span-7">
            <dl className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Fabric Spec</dt>
                <dd className="text-right font-medium text-neutral-950 dark:text-white">
                  {item.fabric}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Weight</dt>
                <dd className="font-mono font-medium text-neutral-950 dark:text-white tabular-nums">
                  {item.gsm}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Target FOB</dt>
                <dd className="font-mono font-semibold text-[var(--sl-accent)] tabular-nums">
                  {item.fobRange} / pc
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">MOQ / Lead Time</dt>
                <dd className="font-mono font-medium text-neutral-950 dark:text-white tabular-nums">
                  {item.moq} pcs · {item.leadTimeDays}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Size Grading</dt>
                <dd className="font-mono text-neutral-950 dark:text-white">{item.sizes}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Colorways</dt>
                <dd className="text-right text-neutral-950 dark:text-white">
                  {item.colorways.join(", ")}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-neutral-500 dark:text-neutral-400">Certifications</dt>
                <dd className="text-right font-mono text-xs text-neutral-700 dark:text-neutral-300">
                  {item.certifications.join(" · ")}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                variant={isShortlisted ? "secondary" : "default"}
                className="flex-1"
                onClick={() => onToggleShortlist(item)}
              >
                {isShortlisted ? (
                  <>
                    <Check className="h-4 w-4" />
                    Shortlisted for RFQ
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add Style to RFQ
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if (!isShortlisted) {
                    onToggleShortlist(item);
                  }
                  onOpenChange(false);
                  onNavigate("contact");
                }}
              >
                Request Sample
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
