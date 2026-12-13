import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Leaf, Recycle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { PageBanner } from "@/components/common/PageBanner";
import { CertificationBadgeCard } from "@/components/home/CertificationBadgeCard";
import {
  CERTIFICATION_BADGES,
  SUSTAINABLE_CLOTHING_OFFERS,
  SUSTAINABLE_MATERIALS,
} from "@/data/sustainabilityData";
import { STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface SustainabilityPageProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function SustainabilityPage({ onNavigate }: SustainabilityPageProps) {
  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* 1. Photographic Sustainability Header */}
      <PageBanner
        image={STUDIO_IMAGES.qualityLab}
        imageAlt="Sustainable textile sourcing and natural fiber swatch inspection"
      >
        <div className="max-w-3xl space-y-4">
          <Typography variant="kicker">Responsible Fashion</Typography>
          <Typography as="h1" variant="h1" className="text-white">
            Sustainability
          </Typography>
          <p className="font-editorial text-xl font-medium text-[var(--sl-accent)] sm:text-2xl">
            Ethical sourcing of sustainable fabrics
          </p>
          <Typography variant="lead" className="text-neutral-200">
            Most of our production is made with sustainable fabrics / materials.
            We offer a wide range of sustainable fabric options across all
            product divisions.
          </Typography>
        </div>
      </PageBanner>

      {/* 2. Certifications Section (All 16 Official Badges) */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Accredited Compliance</span>
              </div>
              <Typography as="h2" variant="h2">
                Certifications
              </Typography>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Verified social, environmental, structural, and organic fiber
                audits governing our Bangladesh partner manufacturing units.
              </p>
            </div>
            <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
              16 Global Standards &amp; Audit Frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {CERTIFICATION_BADGES.map((badge, idx) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.06 }}
              >
                <CertificationBadgeCard badge={badge} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sustainable Materials & Sustainable Clothing Split */}
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Sustainable Materials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-2 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                  <Leaf className="h-4 w-4" />
                  <span>Fiber &amp; Mill Options</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                  Sustainable Materials
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  We offer a wide range of sustainable fabric options across all
                  product divisions, some of them are as below:
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SUSTAINABLE_MATERIALS.map((material) => (
                  <li
                    key={material}
                    className="flex items-start gap-2.5 rounded-md border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2.5 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sl-accent)]" />
                    <span>{material}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right Column: Sustainable Clothing (1-9) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-2 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                  <Recycle className="h-4 w-4" />
                  <span>Circular Apparel Programs</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                  Sustainable clothing
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Sustainable clothing offers at Sewing Lab include:
                </p>
              </div>

              <ol className="space-y-2.5">
                {SUSTAINABLE_CLOTHING_OFFERS.map((offer, idx) => (
                  <li
                    key={offer}
                    className="flex items-start gap-3 rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-800 transition-colors hover:border-[var(--sl-accent)] dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--sl-accent)] tabular-nums pt-0.5">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{offer}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Sustainability at Sewing Lab Closing Manifesto */}
      <section className="bg-[#0A0A0A] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                Sustainability at Sewing Lab
              </p>
              <h2 className="font-editorial text-2xl font-medium tracking-tight text-white sm:text-3xl">
                As the Fashion industry is entering a new post pandemic era, it
                is our continuous commitment to promote responsible fashion.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button size="lg" onClick={() => onNavigate("contact")}>
                Request Sustainable Swatches
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate("suppliers")}
                className="border-white/30 bg-transparent text-white hover:bg-white hover:text-neutral-950 hover:border-white"
              >
                Partner Mill Audits
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
