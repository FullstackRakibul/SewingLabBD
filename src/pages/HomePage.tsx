import { useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HeroSlider } from "@/components/home/HeroSlider";
import { CapabilityBar } from "@/components/home/CapabilityBar";
import { LookbookGrid } from "@/components/home/LookbookGrid";
import { OrderPlanner } from "@/components/home/OrderPlanner";
import { ServiceCards } from "@/components/home/ServiceCards";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { FactoryNetwork } from "@/components/home/FactoryNetwork";
import { StatsCounter } from "@/components/home/StatsCounter";
import { VideoSection } from "@/components/home/VideoSection";
import { FabricLibrary } from "@/components/home/FabricLibrary";
import { CertificationBadgeCard } from "@/components/home/CertificationBadgeCard";
import { HomeFaq } from "@/components/home/HomeFaq";
import { FinalCta } from "@/components/home/FinalCta";
import { STUDIO_IMAGES, type CatalogItem } from "@/data/apparelData";
import { CERTIFICATION_BADGES } from "@/data/sustainabilityData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface HomePageProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
  onInspectItem: (item: CatalogItem) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  inquiryIds: string[];
}

const PULL_QUOTE =
  "These dresses often feature contemporary designs, bold patterns, vibrant colors, and modern silhouettes that appeal to current tastes and preferences";

const STORY_POINTS = [
  {
    title: "Product development",
    detail: "Patterns, fit and samples worked out with you before bulk starts.",
  },
  {
    title: "Strict quality control",
    detail: "Our own inspectors on the factory floor, from cutting to carton.",
  },
  {
    title: "Timely delivery",
    detail: "Weekly photo updates, so you always know where your order stands.",
  },
];

/** Certifications shown on phones before "Show all". */
const MOBILE_CERT_COUNT = 6;

export function HomePage({
  onNavigate,
  onInspectItem,
  onAddToInquiry,
  inquiryIds,
}: HomePageProps) {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(storyProgress, [0, 1], [-24, 24]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white dark:bg-[#0A0A0A]">
        {/* 1. Hero: full-viewport carousel + fanned 3D stacked slider */}
        <HeroSlider onNavigate={onNavigate} />

        {/* 2. Order terms at a glance */}
        <CapabilityBar />

        {/* 3. "Who we are?": story, working principles, studio portrait */}
        <section
          ref={storyRef}
          className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-6 lg:col-span-7">
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
                  Who we are?
                </p>

                <h2 className="overflow-hidden pb-1.5 font-editorial text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] dark:text-white">
                  {[
                    "Trusted Buying & Trading House ",
                    "From Bangladesh to Global Retail",
                  ].map((line, i) => (
                    <motion.span
                      key={line}
                      initial={{ y: 40, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{
                        duration: 0.55,
                        delay: i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ))}
                </h2>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="max-w-[62ch] text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
                >
                  Sewing Lab Limited is a trusted buying &amp; trading house in
                  Bangladesh with its own garment factory and export unit. Our
                  expert team ensures product development, strict quality
                  control, and timely delivery—offering high-quality garments at
                  competitive prices to clients across Europe, the USA, and
                  beyond.
                </motion.p>

                <dl className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                  {STORY_POINTS.map((point) => (
                    <div
                      key={point.title}
                      className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
                    >
                      <dt className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {point.title}
                      </dt>
                      <dd className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {point.detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    variant="secondary"
                    onClick={() => onNavigate("about")}
                  >
                    Discover About Us
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onNavigate("suppliers")}
                  >
                    View Compliant Mills
                  </Button>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 lg:col-span-5 lg:aspect-auto dark:border-neutral-800 dark:bg-neutral-900">
                <motion.img
                  style={{ y: imageParallaxY, scale: 1.12 }}
                  src={STUDIO_IMAGES.heroAtelier}
                  alt="Merchandisers reviewing garments in the Sewing Lab studio in Uttara, Dhaka"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. "Our Product": divisions, lookbook, core programs */}
        <LookbookGrid
          onNavigate={onNavigate}
          onInspectItem={onInspectItem}
          onAddToInquiry={onAddToInquiry}
          inquiryIds={inquiryIds}
        />

        {/* 5. Order planner: indicative cost, lead time and MOQ */}
        <OrderPlanner
          onNavigate={onNavigate}
          onAddToInquiry={onAddToInquiry}
          inquiryIds={inquiryIds}
        />

        {/* 6. "Why Choose Us?": 2x2 hover-fill service cards */}
        <ServiceCards onNavigate={onNavigate} />

        {/* 7. "Perfection In Every Step We Take": full-bleed pull quote */}
        <section className="on-dark relative overflow-hidden bg-[#0A0A0A] text-white">
          <img
            src={STUDIO_IMAGES.factoryFloor}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/65 to-[#0A0A0A]/90"
          />
          <div className="relative z-10 mx-auto max-w-[1000px] space-y-6 px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-36">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
              Perfection In Every Step We Take
            </p>
            <blockquote className="font-editorial text-2xl leading-snug font-medium tracking-tight text-balance text-white sm:text-4xl">
              <span className="sr-only">{PULL_QUOTE}</span>
              <span aria-hidden="true">
                &ldquo;
                {PULL_QUOTE.split(" ").map((word, idx, words) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0.15 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                  >
                    {word}
                    {idx < words.length - 1 && " "}
                  </motion.span>
                ))}
                &rdquo;
              </span>
            </blockquote>
          </div>
        </section>

        {/* 8. "Sewing Lab Sample Section": five-step process */}
        <ProcessStrip onNavigate={onNavigate} />

        {/* 9. Partner factories, capacity and availability */}
        <FactoryNetwork onNavigate={onNavigate} />

        {/* 10. "Our Achievement": animated counters */}
        <StatsCounter />

        {/* 11. Atelier & factory film reel */}
        <VideoSection onNavigate={onNavigate} />

        {/* 12. Responsible fabrics we source */}
        <FabricLibrary onNavigate={onNavigate} />

        {/* 13. Sustainability & certifications */}
        <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
          <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading
              kicker="Sustainability & Certifications"
              icon={ShieldCheck}
              title="Ethical Sourcing of Sustainable Fabrics"
              intro="Most of our production is made with sustainable fabrics / materials across 16 audited international certifications."
              action={
                <Button onClick={() => onNavigate("sustainability")}>
                  Explore Sustainability Page
                  <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />

            <div className="space-y-5">
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATION_BADGES.map((badge, idx) => (
                  <motion.li
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-8%" }}
                    transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                    className={cn(
                      !showAllCerts &&
                        idx >= MOBILE_CERT_COUNT &&
                        "max-sm:hidden"
                    )}
                  >
                    <CertificationBadgeCard badge={badge} layout="row" />
                  </motion.li>
                ))}
              </ul>
              {!showAllCerts && (
                <Button
                  variant="outline"
                  className="w-full sm:hidden"
                  onClick={() => setShowAllCerts(true)}
                >
                  Show All {CERTIFICATION_BADGES.length} Certifications
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* 14. Buyer questions */}
        <HomeFaq onNavigate={onNavigate} />

        {/* 15. Final CTA & inline book appointment form */}
        <FinalCta onNavigate={onNavigate} />
      </div>
    </MotionConfig>
  );
}
