import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface WhyChooseItem {
  number: string;
  title: string;
  body: string;
  proof: string;
  route: PageRoute;
}

interface ServiceCardsProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Sourcing & Pricing: Balancing Quality and Value",
    body: "Our sourcing team finds the right products at the best cost and time, ensuring top quality and competitive prices every time.",
    proof: "Open FOB costing in 48 hours",
    route: "services",
  },
  {
    number: "02",
    title: "Supply Chain Management: Streamlined Efficiency",
    body: "Our supply chain ensures smooth production to delivery flow, with timely service, optimized logistics, and consistent top quality.",
    proof: "45+ audited partner factories",
    route: "suppliers",
  },
  {
    number: "03",
    title: "Production & Quality Assurance",
    body: "Our team ensures smooth garment production, from sourcing to delivery, with top quality, timely service, and competitive pricing.",
    proof: "AQL 2.5 final inspection",
    route: "gallery",
  },
  {
    number: "04",
    title: "Shipping & Cargo Management Excellence: LDP/DDP Solutions",
    body: "We ensure smooth, secure shipping for LDP/DDP shipments, with expert handling and end-to-end support for efficient delivery.",
    proof: "Export documents handled for you",
    route: "services",
  },
];

export function ServiceCards({ onNavigate }: ServiceCardsProps) {
  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12">
          <SectionHeading
            kicker="Why Choose Us?"
            title="We are committed to providing the highest quality products and services"
            intro="One team handles price, production, quality and shipping, so you have a single point of contact from first sample to delivery."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-md border border-neutral-200 bg-white p-7 sm:p-9 transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 dark:border-neutral-800 dark:bg-[#161616]"
            >
              {/* Hover Fill Wipe From Bottom in Dynamic Accent Color */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px translate-y-[102%] bg-[var(--sl-accent)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0"
              />

              <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-2xl font-semibold text-[var(--sl-accent-text)] transition-colors duration-300 group-hover:text-white group-focus-within:text-white tabular-nums">
                    {item.number}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-neutral-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white group-focus-within:text-white" />
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-semibold text-neutral-950 transition-colors duration-300 group-hover:text-white group-focus-within:text-white dark:text-white">
                    {/* Stretched button: the whole card is the click target */}
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="cursor-pointer text-left outline-none after:absolute after:-inset-9 after:content-['']"
                    >
                      {item.title}
                    </button>
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600 transition-colors duration-300 group-hover:text-white/95 group-focus-within:text-white/95 dark:text-neutral-300">
                    {item.body}
                  </p>
                  <p className="pt-3 font-mono text-xs text-neutral-700 transition-colors duration-300 group-hover:text-white group-focus-within:text-white dark:text-neutral-300">
                    {item.proof}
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
