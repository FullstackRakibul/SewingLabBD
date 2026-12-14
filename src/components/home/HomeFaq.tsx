import { ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface HomeFaqProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

/** Answers restate terms already published in apparelData.ts and the Services page. */
const FAQS = [
  {
    q: "What is your minimum order quantity?",
    a: "Most catalog styles start between 400 and 800 pieces. For smaller capsule runs, our Uttara micro-batch line takes orders from 150 pieces.",
  },
  {
    q: "How long do samples take?",
    a: "Proto samples are usually ready in 7 to 14 days. Fit, pre-production and salesman samples are sent to you by DHL or FedEx.",
  },
  {
    q: "How long does bulk production take?",
    a: "Between 35 and 60 days depending on the garment. Jersey tees are the quickest; seam-sealed outerwear takes the longest.",
  },
  {
    q: "How soon will I get a price?",
    a: "We send an open-costing FOB breakdown within 48 hours of receiving your tech pack.",
  },
  {
    q: "How do you check quality?",
    a: "Our inspectors check garments on the line, then run a final AQL 2.5 / 4.0 inspection before cartons are sealed. We also coordinate third-party testing with SGS or Intertek.",
  },
  {
    q: "Can you ship to my door?",
    a: "Yes. We ship on FOB, LDP and DDP terms, and prepare the export documents: bill of lading, GSP/REX, certificate of origin and packing lists.",
  },
];

export function HomeFaq({ onNavigate }: HomeFaqProps) {
  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
            Buyer Questions
          </p>
          <h2 className="font-editorial text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            What buyers ask us first
          </h2>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Can&apos;t find your answer? Our merchandising team in Dhaka can
            help.
          </p>
          <Button variant="secondary" onClick={() => onNavigate("contact")}>
            Ask a Question
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-8 dark:divide-neutral-800 dark:border-neutral-800">
          {FAQS.map((faq, idx) => (
            <details key={faq.q} name="home-faq" open={idx === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-base font-semibold text-neutral-950 transition-colors hover:text-[var(--sl-accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-lg dark:text-white [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[var(--sl-accent-text)] transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[62ch] pb-6 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
