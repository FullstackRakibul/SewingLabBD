import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { CertificationBadge } from "@/data/sustainabilityData";

interface CertificationBadgeCardProps {
  badge: CertificationBadge;
}

export function CertificationBadgeCard({ badge }: CertificationBadgeCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group flex flex-col justify-between rounded-md border border-neutral-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sl-accent)] hover:shadow-md dark:border-neutral-800 dark:bg-white">
      <div className="flex h-20 items-center justify-center p-2">
        {failed ? (
          <div className="flex flex-col items-center justify-center gap-1 text-center">
            <ShieldCheck className="h-6 w-6 text-[var(--sl-accent)]" />
            <span className="font-display text-xs font-bold text-neutral-900">
              {badge.name}
            </span>
          </div>
        ) : (
          <img
            src={badge.imageUrl}
            alt={`${badge.name} compliance certification`}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="mt-3 border-t border-neutral-100 pt-2.5 text-center">
        <p className="font-display text-xs font-semibold text-neutral-950 truncate">
          {badge.name}
        </p>
        <p className="text-[10px] text-neutral-500 truncate">{badge.scope}</p>
      </div>
    </div>
  );
}
