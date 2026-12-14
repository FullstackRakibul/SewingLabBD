import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  sub: string;
}

const ACHIEVEMENTS: StatItem[] = [
  {
    target: 25,
    suffix: "+",
    label: "Years of Experience",
    sub: "Deep apparel domain expertise across knit, woven & denim.",
  },
  {
    target: 80,
    suffix: "+",
    label: "Global Brand Clients",
    sub: "Serving high-street labels & specialty retailers across EU & US.",
  },
  {
    target: 250,
    suffix: "+",
    label: "Projects Completed",
    sub: "Seasonal capsules and high-volume bulk programs shipped on schedule.",
  },
];

function AnimatedNumber({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // easeOutExpo feel
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setCount(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, prefersReduced]);

  return (
    <span className="font-display text-6xl font-bold tracking-tight text-white sm:text-7xl tabular-nums">
      {count}
      <span className="text-[var(--sl-accent)]">{suffix}</span>
    </span>
  );
}

export function StatsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={containerRef}
      className="on-dark border-y border-neutral-800 bg-[#0A0A0A] text-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-2 md:flex-row md:items-end md:justify-between border-b border-neutral-800 pb-6"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
              Our Achievement
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Proven Scale Across Continents
            </h2>
          </div>
          <p className="text-sm text-neutral-400">
            Dhaka Head Office · Partner Export Units · UK Merchandising Support
          </p>
        </motion.div>

        <div className="grid grid-cols-1 divide-y divide-neutral-800 md:grid-cols-3 md:divide-x md:divide-y-0">
          {ACHIEVEMENTS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="py-8 md:py-2 md:px-8 max-md:first:pt-0 md:first:pl-0 max-md:last:pb-0 md:last:pr-0 space-y-2.5"
            >
              <AnimatedNumber
                target={stat.target}
                suffix={stat.suffix}
                active={inView}
              />
              <h3 className="font-display text-base font-semibold text-neutral-100">
                {stat.label}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
