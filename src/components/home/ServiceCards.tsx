import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Typography } from "@/components/ui/typography";

interface WhyChooseItem {
  number: string;
  title: string;
  body: string;
}

const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Sourcing & Pricing: Balancing Quality and Value",
    body: "Our sourcing team finds the right products at the best cost and time, ensuring top quality and competitive prices every time.",
  },
  {
    number: "02",
    title: "Supply Chain Management: Streamlined Efficiency",
    body: "Our supply chain ensures smooth production to delivery flow, with timely service, optimized logistics, and consistent top quality.",
  },
  {
    number: "03",
    title: "Production & Quality Assurance",
    body: "Our team ensures smooth garment production, from sourcing to delivery, with top quality, timely service, and competitive pricing.",
  },
  {
    number: "04",
    title: "Shipping & Cargo Management Excellence: LDP/DDP Solutions",
    body: "We ensure smooth, secure shipping for LDP/DDP shipments, with expert handling and end-to-end support for efficient delivery.",
  },
];

export function ServiceCards() {
  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <Typography variant="kicker">Why Choose Us?</Typography>
            <Typography as="h2" variant="h2">
              We are committed to providing the highest quality products and
              services
            </Typography>
          </div>
          <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
            Four integrated operational pillars protecting target landed margins
            and garment compliance at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-md border border-neutral-200 bg-white p-7 sm:p-9 transition-colors duration-300 dark:border-neutral-800 dark:bg-[#161616]"
            >
              {/* Hover Fill Wipe From Bottom in Dynamic Accent Color */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-full bg-[var(--sl-accent)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />

              <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-2xl font-semibold text-[var(--sl-accent)] transition-colors duration-300 group-hover:text-white tabular-nums">
                    {item.number}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-neutral-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-semibold text-neutral-950 transition-colors duration-300 group-hover:text-white dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600 transition-colors duration-300 group-hover:text-white/95 dark:text-neutral-300">
                    {item.body}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
