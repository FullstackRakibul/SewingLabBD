import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: string;
  title: string;
  tag: string;
  caption: string;
  division: ProductDivision;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-atelier",
    title: "Dhaka Merchandising & Atelier",
    tag: "01 · Pattern & Sample Desk",
    caption: "Rapid tech-pack execution & buyer sample room in Uttara, Dhaka.",
    division: "womenswear",
    image: STUDIO_IMAGES.heroAtelier,
    alt: "Sewing Lab apparel sampling and merchandising studio in Uttara, Dhaka",
  },
  {
    id: "slide-knitwear",
    title: "Sustainable Heavy Knitwear",
    tag: "02 · Circular & Flat Knits",
    caption: "160–480 GSM combed organic cotton fleece, hoodies & jersey staples.",
    division: "knitwear",
    image: STUDIO_IMAGES.knitwearHoodie,
    alt: "Heavyweight black, red, and white cotton hoodies on atelier rack",
  },
  {
    id: "slide-denim",
    title: "Tailored Woven & Ozone Denim",
    tag: "03 · Denim & Shirting",
    caption: "Eco-friendly rope dyeing, laser distressing & crisp oxford shirting.",
    division: "denim",
    image: STUDIO_IMAGES.wovenDenim,
    alt: "Selvedge denim jackets, crisp oxford shirts, and tailored chinos",
  },
  {
    id: "slide-outerwear",
    title: "London-Sampled Outerwear",
    tag: "04 · Outwear & Tailoring",
    caption: "London sample room prototypes seamlessly scaled to Bangladesh lines.",
    division: "outerwear-tailoring",
    image: STUDIO_IMAGES.outerwearTech,
    alt: "Technical outerwear shells and padded vests with crimson detail",
  },
  {
    id: "slide-production",
    title: "LEED-Certified Sewing Lines",
    tag: "05 · Compliant Manufacturing",
    caption: "AQL 2.5 inline inspection across 45+ audited Bangladeshi factories.",
    division: "menswear",
    image: STUDIO_IMAGES.factoryFloor,
    alt: "Compliant Bangladeshi garment manufacturing sewing floor",
  },
];

interface HeroSliderProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const [isPaused, setIsPaused] = useState(Boolean(prefersReduced));
  const touchStartX = useRef<number | null>(null);

  const total = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goNext, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext, activeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Leave arrow keys alone while someone is using a form control.
      if (
        e.target instanceof HTMLElement &&
        e.target.closest("input, textarea, select, [role='tab']")
      ) {
        return;
      }
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  return (
    <section
      aria-label="Featured fashion and garment sourcing carousel"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0]?.clientX - touchStartX.current;
        if (delta > 45) goPrev();
        if (delta < -45) goNext();
        touchStartX.current = null;
      }}
      className="relative flex min-h-[calc(100dvh-3.5rem)] md:min-h-[calc(100dvh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] text-white on-dark"
    >
      {/* Full-Viewport Background Photo with Ken Burns Crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.0 }}
          animate={{ opacity: 1, scale: 1.08 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: 5.5, ease: "linear" },
          }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-50"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark Legibility Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/55"
      />

      {/* Main Split Content Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Headline & Mask Reveal Copy */}
          <div className="space-y-6 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase"
            >
              Uttara, Dhaka · London Sample Room
            </motion.p>

            <div className="overflow-hidden pb-2">
              <motion.h1
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
              >
                Perfection In Every Step{" "}
                <span className="italic text-[var(--sl-accent)]">We Take.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="max-w-lg text-base leading-relaxed text-neutral-300 sm:text-lg"
            >
              Trusted garment manufacturing from Bangladesh to the world.
            </motion.p>

            {/* Active Slide Subline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${currentSlide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="border-l-2 border-[var(--sl-accent)] pl-4 space-y-1"
              >
                <p className="font-mono text-xs text-neutral-400">
                  {currentSlide.tag}
                </p>
                <p className="text-sm font-medium text-white">
                  {currentSlide.title} —{" "}
                  <span className="font-normal text-neutral-300">
                    {currentSlide.caption}
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Button
                size="lg"
                onClick={() => onNavigate("contact")}
                className="group"
              >
                Start the Conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate("products", currentSlide.division)}
                className="border-white/30 bg-transparent text-white hover:bg-white hover:text-neutral-950 hover:border-white"
              >
                Explore {currentSlide.division === "outerwear-tailoring" ? "Outwear" : currentSlide.division.charAt(0).toUpperCase() + currentSlide.division.slice(1)}
              </Button>
            </motion.div>
          </div>

          {/* Right Fanned 3D Stacked Slider Showcase (inspired by reference card deck) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex flex-col items-center justify-center">
              {/* Tilted Card Stack Container */}
              <div className="relative flex w-full max-w-[520px] items-center justify-center py-4 sm:py-6">
                {/* Left Flanking Tilted Slide Preview */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={`Previous slide: ${HERO_SLIDES[prevIndex].title}`}
                  className="hidden sm:block absolute -left-8 top-1/2 -translate-y-1/2 -rotate-6 w-44 h-56 overflow-hidden rounded-lg border border-white/20 bg-neutral-900 shadow-2xl opacity-75 transition-all duration-300 hover:opacity-100 hover:-translate-x-1 cursor-pointer"
                >
                  <img
                    src={HERO_SLIDES[prevIndex].image}
                    alt={HERO_SLIDES[prevIndex].alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35" />
                </button>

                {/* Right Flanking Tilted Slide Preview */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={`Next slide: ${HERO_SLIDES[nextIndex].title}`}
                  className="hidden sm:block absolute -right-8 top-1/2 -translate-y-1/2 rotate-6 w-44 h-56 overflow-hidden rounded-lg border border-white/20 bg-neutral-900 shadow-2xl opacity-75 transition-all duration-300 hover:opacity-100 hover:translate-x-1 cursor-pointer"
                >
                  <img
                    src={HERO_SLIDES[nextIndex].image}
                    alt={HERO_SLIDES[nextIndex].alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35" />
                </button>

                {/* Center Focal Card with Left/Right Arrow Controls */}
                <div className="relative z-10 w-full max-w-[400px] overflow-hidden rounded-xl border border-white/25 bg-neutral-900 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`card-${currentSlide.id}`}
                        src={currentSlide.image}
                        alt={currentSlide.alt}
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0.4, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1.0 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.45 }}
                        className="h-full w-full object-cover cursor-pointer"
                        onClick={() =>
                          onNavigate("products", currentSlide.division)
                        }
                      />
                    </AnimatePresence>

                    {/* Subtle Gradient Overlay for Card Arrow Visibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"
                    />

                    {/* Card Left Arrow */}
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous featured garment"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-md transition-transform hover:scale-105 hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Card Right Arrow */}
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next featured garment"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-md transition-transform hover:scale-105 hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-left">
                      <div>
                        <p className="font-mono text-[11px] text-neutral-300">
                          {currentSlide.tag}
                        </p>
                        <p className="font-display text-sm font-semibold text-white">
                          {currentSlide.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip Directly Below Focal Card */}
              <div
                aria-label="Select slide thumbnail"
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/70 p-2 backdrop-blur-sm"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.title}`}
                      className={cn(
                        "relative h-10 w-14 sm:h-11 sm:w-16 overflow-hidden rounded-md border transition-all cursor-pointer",
                        isActive
                          ? "border-[var(--sl-accent)] ring-2 ring-[var(--sl-accent)]/60 scale-105"
                          : "border-white/20 opacity-55 hover:opacity-95"
                      )}
                    >
                      <img
                        src={slide.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar, Counter & Pause Toggle */}
      <div className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Thin Progress Segments */}
          <div className="flex flex-1 items-center gap-2 max-w-md">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative h-6 flex-1 flex items-center cursor-pointer"
                >
                  <span className="relative h-[2px] w-full overflow-hidden bg-white/20">
                    {active && (
                      <motion.span
                        key={`progress-${slide.id}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.35 : 1 }}
                        transition={{
                          duration: isPaused ? 0 : 5,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left bg-[var(--sl-accent)]"
                      />
                    )}
                    {idx < activeIndex && (
                      <span className="absolute inset-0 bg-white/70" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controls: Pause + Counter 01 / 05 */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume slider" : "Pause slider"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <div className="font-mono text-xs tracking-widest text-neutral-300 tabular-nums">
              <span className="font-semibold text-white">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              <span className="text-neutral-500">/</span>{" "}
              <span>{String(total).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
