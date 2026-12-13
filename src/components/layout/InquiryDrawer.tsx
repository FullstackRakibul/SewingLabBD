import { Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { CatalogItem } from "@/data/apparelData";
import type { PageRoute } from "@/types/navigation";

interface InquiryDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CatalogItem[];
  onRemoveItem: (id: string) => void;
  onProceedToInquiry: (route: PageRoute) => void;
}

export function InquiryDrawer({
  open,
  onOpenChange,
  items,
  onRemoveItem,
  onProceedToInquiry,
}: InquiryDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col justify-between">
        <div className="overflow-y-auto pr-1">
          <SheetHeader className="border-b border-neutral-200 dark:border-neutral-800 pb-4">
            <SheetTitle>RFQ Style Shortlist ({items.length})</SheetTitle>
            <SheetDescription>
              Selected garment styles attach automatically to your buyer inquiry.
            </SheetDescription>
          </SheetHeader>

          {items.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-neutral-900 dark:text-white">
                No styles shortlisted yet
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Add garments from the catalog to request bulk FOB costing or
                proto samples.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-3.5"
                >
                  <div className="space-y-0.5">
                    <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {item.styleCode} · MOQ {item.moq}
                    </p>
                    <p className="text-sm font-medium text-neutral-950 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                      Target FOB {item.fobRange}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-md p-2 text-neutral-400 hover:bg-neutral-100 hover:text-[var(--sl-accent)] dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 space-y-2">
          <Button
            className="w-full"
            disabled={items.length === 0}
            onClick={() => {
              onOpenChange(false);
              onProceedToInquiry("contact");
            }}
          >
            Submit RFQ for {items.length}{" "}
            {items.length === 1 ? "Style" : "Styles"}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => onOpenChange(false)}
          >
            Continue Browsing
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
