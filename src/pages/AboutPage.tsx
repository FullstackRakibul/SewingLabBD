import { ArrowRight, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { ApparelImage } from "@/components/common/ApparelImage";
import { PageBanner } from "@/components/common/PageBanner";
import { STUDIO_IMAGES } from "@/data/apparelData";
import { menuConfig } from "@/data/menu";
import type { PageRoute } from "@/types/navigation";

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Page Header */}
      <PageBanner
        image={STUDIO_IMAGES.factoryFloor}
        imageAlt="Compliant Bangladeshi garment sewing floor"
      >
        <div className="max-w-3xl space-y-4">
          <Typography variant="kicker">About Sewing Lab Ltd.</Typography>
          <Typography as="h1" variant="h1" className="text-white">
            A modern Bangladeshi buying house built on technical precision.
          </Typography>
          <Typography variant="lead" className="text-neutral-200">
            Headquartered in Uttara, Dhaka, Sewing Lab Ltd. bridges global
            apparel buyers and Bangladesh’s premier compliant garment factories
            with speed, transparency, and strict quality governance.
          </Typography>
        </div>
      </PageBanner>

      {/* Story & Studio */}
      <section className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 lg:h-full">
                <ApparelImage
                  src={STUDIO_IMAGES.qualityLab}
                  alt="Textile inspection and Pantone shade matching at Sewing Lab Dhaka"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
              <div className="space-y-4">
                <Typography as="h2" variant="h2">
                  Built for brands that cannot afford production surprises.
                </Typography>
                <Typography variant="body">
                  Traditional garment sourcing often suffers from fragmented
                  communication, missed sample deadlines, and inconsistent bulk
                  quality. Sewing Lab operates differently: our in-house
                  pattern masters, textile engineers, and QA auditors remain
                  embedded inside every stage of your order.
                </Typography>
                <Typography variant="body">
                  From emerging European streetwear labels launching 400-piece
                  capsules to established North American retailers scaling
                  100,000-unit seasonal programs, we match each style to the exact
                  factory line engineered for its fabric and construction.
                </Typography>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-neutral-200 dark:border-neutral-800 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-xl font-bold text-neutral-950 dark:text-white tabular-nums">
                    98.6%
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    On-Time Ex-Factory Rate
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-[var(--sl-accent)] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Open-Book Costing Policy
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-neutral-950 dark:text-white tabular-nums">
                    24h
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Merchandising Response SLA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Typography as="h2" variant="h2" className="mb-8">
            Operating Principles
          </Typography>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Dedicated Merchandising",
                text: "One senior merchandiser owns your tech pack from lab-dip approval through vessel loading.",
              },
              {
                num: "02",
                title: "Zero Unauthorized Subcontracting",
                text: "Every unit stays inside pre-approved, compliance-audited partner lines in Dhaka and Gazipur.",
              },
              {
                num: "03",
                title: "Laboratory Verification",
                text: "Shrinkage, colorfastness, pilling, and GSM weights are tested prior to bulk cutting.",
              },
              {
                num: "04",
                title: "Direct Factory Economics",
                text: "Transparent FOB/CIF pricing with clear visibility into yarn, fabric, CM, and trim costs.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-md border border-neutral-200 bg-white p-6 space-y-2.5 dark:border-neutral-800 dark:bg-[#141414]"
              >
                <span className="font-mono text-xs font-semibold text-[var(--sl-accent)] tabular-nums">
                  {item.num}.
                </span>
                <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dhaka Office Band */}
      <section>
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-md border border-neutral-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between dark:border-neutral-800 dark:bg-[#141414]">
            <div className="space-y-3">
              <Typography as="h3" variant="h3">
                Visit Our Uttara Merchandising Office
              </Typography>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[var(--sl-accent)]" />
                  {menuConfig.company.address}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="h-4 w-4 text-[var(--sl-accent)]" />
                  {menuConfig.company.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[var(--sl-accent)]" />
                  {menuConfig.company.hours}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button onClick={() => onNavigate("contact")}>
                Schedule Buyer Visit
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => onNavigate("suppliers")}>
                View Partner Mills
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
