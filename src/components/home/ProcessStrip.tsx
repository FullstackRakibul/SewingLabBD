import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const desktopShift = useTransform(scrollYProgress, [0, 1], [16, -64]);

  const scrollTrackBy = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
              Sewing Lab Sample Section · London &amp; Dhaka
            </p>
            <h2 className="font-editorial text-3xl font-medium tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Is your perfect look just a stitch away?{" "}
              <span className="italic text-[var(--sl-accent)]">
                Let&apos;s create it together.
              </span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              All initial tailoring samples are handcrafted in our London sample
              room for quick, accurate prototype turnaround; high-quality textiles
              sourced from Europe to Asia.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 lg:col-span-4 lg:justify-end">
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll process left"
                onClick={() => scrollTrackBy(-340)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll process right"
                onClick={() => scrollTrackBy(340)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigate("products", "outerwear-tailoring")}
            >
              Outwear Process
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Horizontal Scrollable Track on Desktop */}
        <motion.div
          style={{ x: desktopShift }}
          className="hidden md:block will-change-transform"
        >
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none]"
          >
            {PROCESS_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="w-[300px] shrink-0 overflow-hidden rounded-md border border-neutral-200 bg-white flex flex-col dark:border-neutral-800 dark:bg-[#141414]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.location}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[var(--sl-accent)] tabular-nums">
                        {item.step}.
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400">
                        {item.location}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Mobile Stacked Cards */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {PROCESS_STEPS.map((item) => (
            <article
              key={`mob-${item.step}`}
              className="overflow-hidden rounded-md border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.location}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <p className="font-mono text-xs text-[var(--sl-accent)] tabular-nums">
                  {item.step} · {item.location}
                </p>
                <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
