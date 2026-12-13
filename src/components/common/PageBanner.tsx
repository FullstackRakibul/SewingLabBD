import type { ReactNode } from "react";
import { STUDIO_IMAGES } from "@/data/apparelData";
import { cn } from "@/lib/utils";

interface PageBannerProps {
  image?: string;
  imageAlt?: string;
  children: ReactNode;
  className?: string;
}

export function PageBanner({
  image = STUDIO_IMAGES.heroAtelier,
  imageAlt = "Sewing Lab Ltd. garment sewing and fashion atelier",
  children,
  className,
}: PageBannerProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-neutral-800 bg-[#0A0A0A] text-white",
        className
      )}
    >
      <img
        src={image}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/80 to-[#0A0A0A]/65"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {children}
      </div>
    </section>
  );
}
