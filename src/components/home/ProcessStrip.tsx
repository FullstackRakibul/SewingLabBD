import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface ProcessStep {
  step: string;
  title: string;
  location: string;
  detail: string;
  image: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Prototype",
    location: "London Sample Room",
    detail:
      "All initial tailoring samples are handcrafted in our London sample room for quick, accurate prototype turnaround.",
    image: STUDIO_IMAGES.heroAtelier,
  },
  {
    step: "02",
    title: "Sourcing",
    location: "Europe to Asia Mills",
    detail:
      "High-quality textiles, eco-friendly yarns, and custom trims sourced from accredited European and Asian mills.",
    image: STUDIO_IMAGES.qualityLab,
  },
  {
    step: "03",
    title: "Production",
    location: "Bangladesh Export Units",
    detail:
      "Seamless tech-pack transfer into LEED-certified knitwear, woven, and denim partner factories in Dhaka & Gazipur.",
    image: STUDIO_IMAGES.factoryFloor,
  },
  {
    step: "04",
    title: "QC Inspection",
    location: "Inline & AQL 2.5 Lab",
    detail:
      "100% inline garment checks, GSM verification, and third-party SGS/Intertek testing prior to carton seal.",
    image: STUDIO_IMAGES.wovenDenim,
  },
  {
    step: "05",
    title: "Shipping",
    location: "LDP / DDP Global",
    detail:
      "Complete export documentation, GSP/REX certification, and coordinated Chattogram sea & air freight.",
    image: STUDIO_IMAGES.outerwearTech,
  },
];

interface ProcessStripProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function ProcessStrip({ onNavigate }: ProcessStripProps) {
  return (
    <section className="overflow-hidden border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          editorial
          kicker="Sewing Lab Sample Section · London & Dhaka"
          title={
            <>
              Is your perfect look just a stitch away?{" "}
              <span className="italic text-[var(--sl-accent)]">
                Let&apos;s create it together.
              </span>
            </>
          }
          intro="All initial tailoring samples are handcrafted in our London sample room for quick, accurate prototype turnaround; high-quality textiles sourced from Europe to Asia."
          action={
            <Button
              variant="secondary"
              onClick={() => onNavigate("products", "outerwear-tailoring")}
            >
              Outwear Process
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />

        {/* Swipeable on small screens; all five steps in view on desktop */}
        <ol
          tabIndex={0}
          aria-label="Production process, five steps"
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-ring sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:ml-0 lg:-mr-5 lg:grid lg:grid-cols-5 lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {PROCESS_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group w-[72vw] max-w-[280px] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-md bg-neutral-100 lg:mr-5 lg:aspect-[4/5] dark:bg-neutral-900">
                <img
                  src={item.image}
                  alt={`${item.title}: ${item.location}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Running stitch joining one step to the next */}
              <div aria-hidden="true" className="mt-5 flex items-center">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--sl-accent)]" />
                {idx < PROCESS_STEPS.length - 1 && (
                  <span className="ml-2 flex-1 border-t-2 border-dashed border-[var(--sl-accent)]/50 max-lg:-mr-3 lg:mr-2" />
                )}
              </div>

              <div className="mt-4 space-y-1.5 lg:pr-5">
                <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  <span className="mr-2 font-mono text-sm text-[var(--sl-accent-text)] tabular-nums">
                    {item.step}
                  </span>
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  {item.location}
                </p>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
