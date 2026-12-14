import { motion } from "motion/react";
import { ArrowRight, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SUPPLIER_FACTORIES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface FactoryNetworkProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

const toPieces = (capacity: string) => Number(capacity.replace(/\D/g, ""));
const maxCapacity = Math.max(
  ...SUPPLIER_FACTORIES.map((f) => toPieces(f.monthlyCapacity))
);

export function FactoryNetwork({ onNavigate }: FactoryNetworkProps) {
  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          kicker="Factory Network"
          icon={Factory}
          title="Where your garments are made"
          intro="Each program goes to a partner unit that specialises in that product, across five production zones around Dhaka."
          action={
            <Button variant="outline" onClick={() => onNavigate("suppliers")}>
              View Factory Directory
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />

        <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
          {SUPPLIER_FACTORIES.map((factory, idx) => (
            <motion.li
              key={factory.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-12 md:items-center"
            >
              <div className="col-span-2 space-y-1 md:col-span-5">
                <p className="font-mono text-xs text-[var(--sl-accent-text)]">
                  {factory.zone}
                </p>
                <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  {factory.name}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {factory.specialty}
                </p>
              </div>

              <div className="col-span-2 space-y-2 md:col-span-3">
                <p className="text-sm text-neutral-600 tabular-nums dark:text-neutral-400">
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    {factory.monthlyCapacity}
                  </span>{" "}
                  / month
                </p>
                <div
                  aria-hidden="true"
                  className="h-1 w-full bg-neutral-200 dark:bg-neutral-800"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: `${(toPieces(factory.monthlyCapacity) / maxCapacity) * 100}%`,
                    }}
                    className="h-full origin-left bg-[var(--sl-accent)]"
                  />
                </div>
              </div>

              <div className="text-sm md:col-span-2">
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Lead time
                </p>
                <p className="font-medium text-neutral-950 tabular-nums dark:text-white">
                  {factory.leadTime}
                </p>
              </div>

              <p className="flex items-center gap-2 self-end text-sm font-medium text-neutral-800 md:col-span-2 md:justify-self-end md:self-center dark:text-neutral-200">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    factory.availability === "Open Capacity"
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-amber-500"
                  )}
                />
                {factory.availability}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
