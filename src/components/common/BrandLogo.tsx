import { useState } from "react";
import { menuConfig } from "@/data/menu";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoUrl = menuConfig.company.logoUrl;

  if (!logoUrl || imgFailed) {
    return (
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight whitespace-nowrap",
          variant === "dark" ? "text-white" : "text-neutral-950",
          className
        )}
      >
        <span className="text-[#D91E2A]">SEWING</span> LAB
        {variant === "dark" ? " LTD." : ""}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center shrink-0",
        variant === "dark" && "rounded-sm bg-white px-2.5 py-1",
        className
      )}
    >
      <img
        src={logoUrl}
        alt={`${menuConfig.company.name} Logo`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={cn(
          "w-auto object-contain block",
          variant === "dark" ? "h-8 sm:h-9" : "h-9 md:h-10"
        )}
      />
    </span>
  );
}
