import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { PageBanner } from "@/components/common/PageBanner";
import { SERVICES_LIST, STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const LEAD_TIME_PROFILES = [
  {
    id: "knit",
    label: "Knitwear (Tees, Hoodies, Fleece)",
    protoDays: 10,
    fabricDays: 18,
    productionDays: 17,
    totalDays: "40 – 45 Days",
    moq: "400 – 500 pcs / color",
  },
  {
    id: "woven",
    label: "Woven & Denim (Shirts, Chinos, Jackets)",
    protoDays: 14,
    fabricDays: 22,
    productionDays: 19,
    totalDays: "50 – 55 Days",
    moq: "400 – 600 pcs / style",
  },
  {
    id: "outerwear",
    label: "Technical Outerwear & Seam-Sealed",
    protoDays: 14,
    fabricDays: 25,
    productionDays: 21,
    totalDays: "55 – 65 Days",
    moq: "500 – 600 pcs / style",
  },
] as const;

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedProfileId, setSelectedProfileId] = useState<string>("knit");
  const activeProfile =
    LEAD_TIME_PROFILES.find((p) => p.id === selectedProfileId) ??
    LEAD_TIME_PROFILES[0];

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <PageBanner
        image={STUDIO_IMAGES.qualityLab}
        imageAlt="Textile lab testing and technical garment merchandising desk"
      >
        <div className="max-w-3xl space-y-4">
          <Typography variant="kicker">Buying House Services</Typography>
          <Typography as="h1" variant="h1" className="text-white">
            End-to-end garment development, sourcing &amp; quality control.
          </Typography>
          <Typography variant="lead" className="text-neutral-200">
            Every service is engineered to shorten sampling cycles, protect
            target FOB margins, and guarantee compliant export shipments.
          </Typography>
        </div>
      </PageBanner>

      {/* Core Services Grid */}
      <section className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_LIST.map((service) => (
              <Card key={service.number} className="bg-white dark:bg-[#141414]">
                <CardContent className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-baseline justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4">
                    <span className="font-mono text-sm font-semibold text-[var(--sl-accent)] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      SLA · {service.turnaround}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                      {service.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2">
                    {service.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2.5 text-sm text-neutral-800 dark:text-neutral-200"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lead Time & Production Planner */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <Typography variant="kicker">Production Calendar</Typography>
              <Typography as="h2" variant="h2">
                Typical Ex-Factory Lead Time Breakdown
              </Typography>
              <Typography variant="body">
                Select a garment category to inspect standard sampling, fabric
                knitting/weaving, and sewing line allocation windows from PO
                confirmation.
              </Typography>

              <div className="flex flex-col gap-2 pt-2">
                {LEAD_TIME_PROFILES.map((profile) => {
                  const active = profile.id === activeProfile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedProfileId(profile.id)}
                      className={cn(
                        "rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer",
                        active
                          ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                          : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-white"
                      )}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="bg-white dark:bg-[#141414]">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Selected Category
                      </p>
                      <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                        {activeProfile.label}
                      </h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Total Lead Time
                      </p>
                      <p className="font-mono text-lg font-semibold text-[var(--sl-accent)] tabular-nums">
                        {activeProfile.totalDays}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        phase: "01. Proto & Fit Sampling + Lab Dips",
                        days: activeProfile.protoDays,
                        width: "28%",
                      },
                      {
                        phase: "02. Yarn / Fabric Mill Knitting & Dyeing",
                        days: activeProfile.fabricDays,
                        width: "42%",
                      },
                      {
                        phase: "03. Cutting, Sewing, Finishing & AQL 2.5 QC",
                        days: activeProfile.productionDays,
                        width: "30%",
                      },
                    ].map((stage) => (
                      <div key={stage.phase} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-neutral-900 dark:text-neutral-100">
                            {stage.phase}
                          </span>
                          <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                            ~{stage.days} Days
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-neutral-100 dark:bg-neutral-800">
                          <div
                            className="h-full bg-[var(--sl-accent)] transition-all duration-300"
                            style={{ width: stage.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-neutral-200 dark:border-neutral-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                      Standard MOQ: {activeProfile.moq}
                    </p>
                    <Button onClick={() => onNavigate("contact")}>
                      Start Sampling Brief
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
