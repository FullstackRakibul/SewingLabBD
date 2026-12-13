import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductSilhouette } from "@/data/productsData";

interface ApparelImageProps {
  src?: string;
  alt: string;
  className?: string;
  silhouetteType?: ProductSilhouette;
  styleCode?: string;
}

function TechnicalGarmentSvg({
  type = "hoodie",
  styleCode,
}: {
  type?: ProductSilhouette;
  styleCode?: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-neutral-100 p-6 text-neutral-900">
      <svg
        viewBox="0 0 180 160"
        className="h-36 w-40 stroke-neutral-900"
        fill="none"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {type === "dress" ? (
          <>
            <path
              d="M66 20 L76 36 L90 48 L104 36 L114 20 L126 30 L118 68 L138 142 H42 L62 68 L54 30 Z"
              fill="#ffffff"
            />
            <line x1="62" y1="68" x2="118" y2="68" stroke="#D91E2A" />
            <line x1="90" y1="48" x2="90" y2="68" />
          </>
        ) : type === "blazer" || type === "trench" ? (
          <>
            <path
              d="M62 20 L30 40 L42 78 L54 68 V140 H126 V68 L138 78 L150 40 L118 20 L102 36 L90 56 L78 36 Z"
              fill="#ffffff"
            />
            <line x1="90" y1="56" x2="90" y2="140" />
            <path d="M68 20 L84 54 L90 56 L96 54 L112 20" stroke="#D91E2A" />
            <line x1="54" y1="90" x2="126" y2="90" strokeDasharray="3 3" />
          </>
        ) : type === "cardigan" ? (
          <>
            <path
              d="M64 24 L30 44 L42 78 L56 68 V128 H124 V68 L138 78 L150 44 L116 24 L90 62 Z"
              fill="#ffffff"
            />
            <line x1="90" y1="62" x2="90" y2="128" stroke="#D91E2A" />
            <circle cx="86" cy="76" r="1.5" fill="#0A0A0A" />
            <circle cx="86" cy="94" r="1.5" fill="#0A0A0A" />
            <circle cx="86" cy="112" r="1.5" fill="#0A0A0A" />
          </>
        ) : type === "bedding" ? (
          <>
            <rect x="34" y="34" width="112" height="92" rx="3" fill="#ffffff" />
            <rect x="46" y="44" width="40" height="22" rx="2" stroke="#D91E2A" />
            <rect x="94" y="44" width="40" height="22" rx="2" stroke="#D91E2A" />
            <line x1="34" y1="76" x2="146" y2="76" />
          </>
        ) : type === "trouser" ? (
          <>
            <path d="M56 20 H124 L132 138 H102 L90 62 L78 138 H48 Z" fill="#ffffff" />
            <line x1="56" y1="30" x2="124" y2="30" stroke="#D91E2A" />
            <line x1="90" y1="20" x2="90" y2="52" />
          </>
        ) : type === "shirt" || type === "jacket" ? (
          <>
            <path
              d="M62 24 L32 42 L44 74 L56 64 V130 H124 V64 L136 74 L148 42 L118 24 L106 32 H74 Z"
              fill="#ffffff"
            />
            <line x1="90" y1="32" x2="90" y2="130" stroke="#D91E2A" />
            <path d="M74 24 L90 38 L106 24" />
          </>
        ) : type === "vest" ? (
          <>
            <path
              d="M66 24 L50 38 V68 L58 78 V130 H122 V78 L130 68 V38 L114 24 L102 32 H78 Z"
              fill="#ffffff"
            />
            <line x1="90" y1="32" x2="90" y2="130" stroke="#D91E2A" />
            <line x1="58" y1="62" x2="122" y2="62" strokeDasharray="3 3" />
          </>
        ) : (
          <>
            <path
              d="M64 24 L30 44 L42 74 L56 64 V130 H124 V64 L138 74 L150 44 L116 24 C108 34 72 34 64 24 Z"
              fill="#ffffff"
            />
            <path d="M70 96 H110 L114 118 H66 Z" stroke="#D91E2A" />
          </>
        )}
      </svg>
      {styleCode && (
        <span className="mt-2 font-mono text-xs tracking-wide text-neutral-500 tabular-nums">
          Atelier Flat · {styleCode}
        </span>
      )}
    </div>
  );
}

export function ApparelImage({
  src,
  alt,
  className,
  silhouetteType = "hoodie",
  styleCode,
}: ApparelImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={cn("h-full w-full overflow-hidden bg-neutral-100", className)}>
        <TechnicalGarmentSvg type={silhouetteType} styleCode={styleCode} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
