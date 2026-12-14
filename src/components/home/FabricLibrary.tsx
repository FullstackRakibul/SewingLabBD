import { motion } from "motion/react";
import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { STUDIO_IMAGES } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface FabricLibraryProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

/** Buyer-facing grouping of SUSTAINABLE_MATERIALS in sustainabilityData.ts. */
const FABRIC_GROUPS = [
  {
    title: "Natural fibres",
    items: ["BCI & organic cotton", "CMiA cotton", "Belgian linen", "Hemp", "Bamboo"],
  },
  {
    title: "Wood-based fibres",
    items: ["Tencel & RE-FIBRA", "EcoVero viscose", "LivaEco viscose", "FSC viscose"],
  },
  {
    title: "Recycled",
    items: ["Recycled cotton", "Recycled polyester"],
  },
  {
    title: "Denim & finishing",
    items: ["Sustainable denim", "Low-impact EIM washing", "Herbal dyes", "Protective finishes"],
  },
];

export function FabricLibrary({ onNavigate }: FabricLibraryProps) {
  return (
    <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          editorial
          kicker="Fabric Library"
          icon={Leaf}
          title={
            <>
              Start with the fabric.{" "}
              <span className="italic text-[var(--sl-accent)]">
                The rest follows.
              </span>
            </>
          }
          intro="Responsible fibres and finishes we source for knit, woven and denim programs."
          action={
            <Button
              variant="outline"
              onClick={() => onNavigate("sustainability")}
            >
              See All Materials
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="aspect-[16/10] overflow-hidden rounded-md border border-neutral-200 lg:col-span-5 lg:aspect-auto dark:border-neutral-800">
            <img
              src={STUDIO_IMAGES.qualityLab}
              alt="Red and white fabric swatches under a thread-count loupe"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <dl className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-7 dark:divide-neutral-800 dark:border-neutral-800">
            {FABRIC_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="grid gap-3 py-6 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  {group.title}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-[#161616] dark:text-neutral-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
