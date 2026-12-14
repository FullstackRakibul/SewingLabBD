import { CATALOG_ITEMS } from "@/data/apparelData";

const moqs = CATALOG_ITEMS.map((item) => item.moq);
const leadTimes = CATALOG_ITEMS.map((item) => parseInt(item.leadTimeDays, 10));

const FACTS = [
  {
    value: `${Math.min(...moqs)}–${Math.max(...moqs)}`,
    unit: "pcs",
    label: "Minimum order per style",
  },
  {
    value: `${Math.min(...leadTimes)}–${Math.max(...leadTimes)}`,
    unit: "days",
    label: "Bulk production lead time",
  },
  { value: "48", unit: "hours", label: "Open FOB costing" },
  { value: "AQL 2.5", unit: "", label: "Final inspection standard" },
];

/** The four numbers a buyer checks first, directly under the hero. */
export function CapabilityBar() {
  return (
    <section
      aria-label="Order terms at a glance"
      className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]"
    >
      <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-7 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10 dark:lg:divide-neutral-800">
        {FACTS.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col-reverse gap-1.5 lg:px-8 lg:first:pl-0 lg:last:pr-0"
          >
            <dt className="text-xs text-neutral-600 dark:text-neutral-400">
              {fact.label}
            </dt>
            <dd className="font-display text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums sm:text-3xl dark:text-white">
              {fact.value}
              {fact.unit && (
                <span className="ml-1.5 text-sm font-medium tracking-normal text-[var(--sl-accent-text)]">
                  {fact.unit}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
