import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSlider } from "@/components/home/HeroSlider";
import { VideoSection } from "@/components/home/VideoSection";
import { ServiceCards } from "@/components/home/ServiceCards";
import { StatsCounter } from "@/components/home/StatsCounter";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { CertificationBadgeCard } from "@/components/home/CertificationBadgeCard";
import { LookbookGrid } from "@/components/home/LookbookGrid";
import { FinalCta } from "@/components/home/FinalCta";
import { STUDIO_IMAGES, type CatalogItem } from "@/data/apparelData";
import { CERTIFICATION_BADGES } from "@/data/sustainabilityData";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface HomePageProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
  onInspectItem: (item: CatalogItem) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  inquiryIds: string[];
}

const PULL_QUOTE_WORDS =
  "These dresses often feature contemporary designs, bold patterns, vibrant colors, and modern silhouettes that appeal to current tastes and preferences".split(
    " "
  );

export function HomePage({
  onNavigate,
  onInspectItem,
  onAddToInquiry,
  inquiryIds,
}: HomePageProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(storyProgress, [0, 1], [-24, 24]);

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* 1. Hero — Full-Viewport Carousel + Fanned 3D Stacked Slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* 2. "Who we are?" — Sticky Split Layout + Parallax Atelier Portrait */}
      <section
        ref={storyRef}
        className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Sticky Manifesto */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                Who we are?
              </p>

              <div className="space-y-1 overflow-hidden">
                {[
                  "Trusted Buying & Trading House",
                  "From Bangladesh to Global Retail",
                ].map((line, i) => (
                  <motion.h2
                    key={line}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-editorial text-3xl font-medium tracking-tight text-neutral-950 dark:text-white sm:text-4xl"
                  >
                    {line}
                  </motion.h2>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
              >
                Sewing Lab Limited is a trusted buying &amp; trading house in
                Bangladesh with its own garment factory and export unit. Our
                expert team ensures product development, strict quality control,
                and timely delivery—offering high-quality garments at competitive
                prices to clients across Europe, the USA, and beyond.
              </motion.p>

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

            {/* Right Column: Parallax Garment & Studio Image */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 aspect-[4/5] dark:border-neutral-800 dark:bg-neutral-900">
                <motion.img
                  style={{ y: imageParallaxY, scale: 1.08 }}
                  src={STUDIO_IMAGES.qualityLab}
                  alt="Textile inspection and swatch review at Sewing Lab Uttara studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Atelier & Production Video Showcase Section */}
      <VideoSection onNavigate={onNavigate} />

      {/* 4. "Why Choose Us?" — 2x2 Hover-Fill Service Cards */}
      <ServiceCards />

      {/* 5. "Perfection In Every Step We Take" — Editorial Full-Bleed Pull-Quote Band */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
        <img
          src={STUDIO_IMAGES.factoryFloor}
          alt="Garment craft and quality manufacturing floor"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/75 to-[#0A0A0A]/90"
        />
        <div className="relative z-10 mx-auto max-w-[1000px] px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28 space-y-6">
          <p className="font-mono text-xs font-medium tracking-[0.22em] text-[var(--sl-accent)] uppercase">
            Perfection In Every Step We Take
          </p>
          <blockquote className="font-editorial text-2xl font-medium leading-snug tracking-tight text-white sm:text-4xl">
            &ldquo;
            {PULL_QUOTE_WORDS.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0.15 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </motion.span>
            ))}
            &rdquo;
          </blockquote>
        </div>
      </section>

      {/* 6. "Our Achievement" — Animated Count-Up Counters */}
      <StatsCounter />

      {/* 7. "Sewing Lab Sample Section" — London Sample Room & Process Strip */}
      <ProcessStrip onNavigate={onNavigate} />

      {/* 8. Sustainability & Certifications Preview Band */}
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent)] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Sustainability &amp; Certifications</span>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Ethical Sourcing of Sustainable Fabrics
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                Most of our production is made with sustainable fabrics /
                materials across 16 audited international certifications.
              </p>
            </div>
            <Button onClick={() => onNavigate("sustainability")}>
              Explore Sustainability Page
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
            {CERTIFICATION_BADGES.map((badge, idx) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.35, delay: (idx % 8) * 0.04 }}
              >
                <CertificationBadgeCard badge={badge} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. "Our Product" — Lookbook Gallery + 7 Divisions + Core Programs */}
      <LookbookGrid
        onNavigate={onNavigate}
        onInspectItem={onInspectItem}
        onAddToInquiry={onAddToInquiry}
        inquiryIds={inquiryIds}
      />

      {/* 10. Final CTA & Inline Book Appointment Form */}
      <FinalCta onNavigate={onNavigate} />
    </div>
  );
}
