import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Play, Pause, Film, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface FilmChapter {
  id: string;
  code: string;
  title: string;
  location: string;
  duration: string;
  summary: string;
  image: string;
}

const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: "ch-01",
    code: "01",
    title: "Dhaka Pattern & Merchandising Studio",
    location: "Uttara Sector 12, Dhaka",
    duration: "00:18",
    summary:
      "Inside our sampling atelier where global fashion buyers review fit blocks, original hand-drawn prints, and trim boards.",
    image: STUDIO_IMAGES.heroAtelier,
  },
  {
    id: "ch-02",
    code: "02",
    title: "LEED-Certified Sewing Operations",
    location: "Gazipur & Ashulia Lines",
    duration: "00:24",
    summary:
      "Synchronized knitwear, woven shirting, and activewear lines operating under BSC, Sedex, and RSC structural safety standards.",
    image: STUDIO_IMAGES.factoryFloor,
  },
  {
    id: "ch-03",
    code: "03",
    title: "Eco Denim & Low-Impact EIM Washing",
    location: "Sustainable Washing Unit",
    duration: "00:20",
    summary:
      "Ozone bleaching, laser finishing, and ZDHC closed-loop water treatment delivering responsible indigo collections.",
    image: STUDIO_IMAGES.wovenDenim,
  },
  {
    id: "ch-04",
    code: "04",
    title: "Textile Quality Lab & Pre-Shipment QC",
    location: "AQL 2.5 Inspection Desk",
    duration: "00:16",
    summary:
      "D65 lightbox lab-dip checks, GSM fabric weight verification, and inline quality assurance prior to LDP/DDP dispatch.",
    image: STUDIO_IMAGES.qualityLab,
  },
];

interface VideoSectionProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function VideoSection({ onNavigate }: VideoSectionProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const [playing, setPlaying] = useState(!prefersReduced);
  const active = FILM_CHAPTERS[chapterIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % FILM_CHAPTERS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
              <Film className="h-3.5 w-3.5" />
              <span>Atelier &amp; Factory Film Reel</span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              From Thread to Container in Real Time
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Reel
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play Reel
                </>
              )}
            </Button>
            <Button size="sm" onClick={() => onNavigate("gallery")}>
              Full Studio Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Interactive Video Stage + Chapter Rail */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Animated 16:9 Cinema Stage */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-neutral-200 bg-[#0A0A0A] dark:border-neutral-800">
              <AnimatePresence mode="sync">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.0 }}
                  animate={{ opacity: 1, scale: playing ? 1.07 : 1.02 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.7 },
                    scale: { duration: 4.5, ease: "linear" },
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20"
              />

              {/* Top Overlay Timecode & Controls */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between text-xs text-white/90">
                <span className="inline-flex items-center gap-2 rounded-sm bg-black/70 px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      playing ? "bg-[var(--sl-accent)]" : "bg-neutral-400"
                    )}
                  />
                  REEL CH {active.code} · {active.location}
                </span>

                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause motion reel" : "Play motion reel"}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[var(--sl-accent)] transition-colors cursor-pointer"
                >
                  {playing ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 ml-0.5" />
                  )}
                </button>
              </div>

              {/* Bottom Caption & Progress */}
              <div className="absolute bottom-4 left-4 right-4 space-y-3 text-white">
                <div className="max-w-xl space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-semibold">
                    {active.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-200 line-clamp-2">
                    {active.summary}
                  </p>
                </div>

                <div className="h-[2px] w-full overflow-hidden bg-white/25">
                  <motion.div
                    key={`bar-${active.id}-${playing}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: playing ? 1 : 0.45 }}
                    transition={{
                      duration: playing ? 4.5 : 0,
                      ease: "linear",
                    }}
                    className="h-full origin-left bg-[var(--sl-accent)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Chapter Selector Column */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-4">
            {FILM_CHAPTERS.map((chap, idx) => {
              const selected = idx === chapterIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setChapterIndex(idx)}
                  className={cn(
                    "group flex flex-1 items-start gap-3.5 rounded-md border p-4 text-left transition-all cursor-pointer",
                    selected
                      ? "on-dark border-[var(--sl-accent)] bg-neutral-950 text-white dark:bg-[#1A1A1A]"
                      : "border-neutral-200 bg-[#FAFAFA] text-neutral-800 hover:border-neutral-950 dark:border-neutral-800 dark:bg-[#121212] dark:text-neutral-200 dark:hover:border-white"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold tabular-nums pt-0.5",
                      selected
                        ? "text-[var(--sl-accent-text)]"
                        : "text-neutral-500 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white"
                    )}
                  >
                    {chap.code}
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-semibold leading-snug">
                      {chap.title}
                    </p>
                    <p
                      className={cn(
                        "text-[11px] tabular-nums",
                        selected
                          ? "text-neutral-300"
                          : "text-neutral-500 dark:text-neutral-400"
                      )}
                    >
                      {chap.location} · {chap.duration}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
