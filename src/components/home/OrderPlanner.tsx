import { useState } from "react";
import { ArrowRight, Calculator, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApparelImage } from "@/components/common/ApparelImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CATALOG_ITEMS, type CatalogItem } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface OrderPlannerProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  inquiryIds: string[];
}

/** One representative style per garment category. */
const PLANNER_STYLES = CATALOG_ITEMS.filter(
  (item, idx, all) =>
    all.findIndex((other) => other.category === item.category) === idx
);

const MIN_QTY = 100;
const MAX_QTY = 10000;
const QTY_STEP = 100;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const pieces = new Intl.NumberFormat("en-US");

function parseFobRange(range: string): [number, number] {
  const [low = 0, high = low] = (range.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  return [low, high];
}

export function OrderPlanner({
  onNavigate,
  onAddToInquiry,
  inquiryIds,
}: OrderPlannerProps) {
  const [styleId, setStyleId] = useState(PLANNER_STYLES[0].id);
  // Kept as text so the field can be cleared while typing.
  const [qtyText, setQtyText] = useState("1000");

  const style =
    PLANNER_STYLES.find((item) => item.id === styleId) ?? PLANNER_STYLES[0];
  const qty = Math.max(0, Math.floor(Number(qtyText) || 0));
  const [fobLow, fobHigh] = parseFobRange(style.fobRange);
  const belowMoq = qty < style.moq;
  const isAdded = inquiryIds.includes(style.id);

  const clampQty = () =>
    setQtyText(String(Math.min(MAX_QTY, Math.max(MIN_QTY, qty))));

  return (
    <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          kicker="Order Planner"
          icon={Calculator}
          title="See what your order could look like"
          intro="Pick a garment type and a quantity for a first estimate. We confirm the final price once we have your tech pack."
        />

        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-neutral-200 lg:grid-cols-12 dark:border-neutral-800">
          {/* Inputs */}
          <div className="space-y-8 bg-white p-6 sm:p-9 lg:col-span-7 dark:bg-[#161616]">
            <fieldset>
              <legend className="mb-3 text-sm font-medium text-neutral-950 dark:text-white">
                Garment type
              </legend>
              <div className="flex flex-wrap gap-2">
                {PLANNER_STYLES.map((item) => (
                  <label
                    key={item.id}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center rounded-md border px-4 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2",
                      item.id === style.id
                        ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                        : "border-neutral-300 text-neutral-700 hover:border-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-white"
                    )}
                  >
                    <input
                      type="radio"
                      name="planner-style"
                      value={item.id}
                      checked={item.id === style.id}
                      onChange={() => setStyleId(item.id)}
                      className="sr-only"
                    />
                    {item.category}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="planner-qty">Quantity (pieces)</Label>
                <Input
                  id="planner-qty"
                  type="number"
                  inputMode="numeric"
                  min={MIN_QTY}
                  max={MAX_QTY}
                  step={QTY_STEP}
                  value={qtyText}
                  onChange={(e) => setQtyText(e.target.value)}
                  onBlur={clampQty}
                  className="w-32 text-right tabular-nums"
                />
              </div>
              <input
                type="range"
                aria-label="Quantity slider"
                min={MIN_QTY}
                max={MAX_QTY}
                step={QTY_STEP}
                value={Math.min(MAX_QTY, Math.max(MIN_QTY, qty))}
                onChange={(e) => setQtyText(e.target.value)}
                className="mt-4 h-6 w-full cursor-pointer accent-[var(--sl-accent)]"
              />
              <div className="flex justify-between text-xs text-neutral-600 tabular-nums dark:text-neutral-400">
                <span>{pieces.format(MIN_QTY)}</span>
                <span>{pieces.format(MAX_QTY)}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-neutral-100">
                {style.image ? (
                  <ApparelImage
                    key={style.id}
                    src={style.image}
                    alt={style.imageAlt}
                    silhouetteType={style.silhouetteType}
                  />
                ) : (
                  <span className="flex h-full items-center justify-center font-mono text-[11px] text-neutral-600">
                    {style.styleCode}
                  </span>
                )}
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Based on
                </p>
                <p className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {style.name}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  {style.fabric} · {style.gsm}
                </p>
              </div>
            </div>
          </div>

          {/* Estimate */}
          <div className="on-dark flex flex-col justify-between gap-8 bg-[#0A0A0A] p-6 text-white sm:p-9 lg:col-span-5">
            <div aria-live="polite" className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-neutral-300">Estimated FOB value</p>
                <p className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                  {usd.format(qty * fobLow)} – {usd.format(qty * fobHigh)}
                </p>
              </div>

              <dl className="divide-y divide-neutral-800 border-y border-neutral-800 text-sm">
                {[
                  ["Price per piece", style.fobRange],
                  ["Production lead time", style.leadTimeDays],
                  ["Minimum order", `${pieces.format(style.moq)} pcs`],
                ].map(([term, detail]) => (
                  <div key={term} className="flex justify-between gap-4 py-3">
                    <dt className="text-neutral-400">{term}</dt>
                    <dd className="font-medium tabular-nums">{detail}</dd>
                  </div>
                ))}
              </dl>

              <p className="border-l-2 border-[var(--sl-accent)] pl-4 text-sm leading-relaxed text-neutral-300">
                {belowMoq
                  ? `This is below the ${pieces.format(style.moq)} pc minimum for this style. Our Uttara micro-batch line takes capsule runs from 150 pcs, so talk to us about options.`
                  : "This quantity meets the minimum for this style."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {belowMoq ? (
                <Button onClick={() => onNavigate("contact")}>
                  Ask About Small Runs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <>
                  <Button
                    onClick={() => onAddToInquiry(style)}
                    aria-pressed={isAdded}
                  >
                    {isAdded ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    {isAdded ? "Shortlisted" : "Add to RFQ"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onNavigate("contact")}
                    className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white hover:text-neutral-950 dark:bg-transparent dark:hover:bg-white dark:hover:text-neutral-950"
                  >
                    Request a Quote
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
