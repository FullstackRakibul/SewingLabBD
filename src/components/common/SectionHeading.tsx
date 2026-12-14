import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  icon?: LucideIcon;
  /** Right-aligned slot for buttons or a supporting note. */
  action?: ReactNode;
  /** Use the Playfair editorial face instead of the Archivo display face. */
  editorial?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  intro,
  icon: Icon,
  action,
  editorial = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
          {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
          <span>{kicker}</span>
        </p>
        <h2
          className={cn(
            "text-3xl tracking-tight text-neutral-950 dark:text-white sm:text-4xl",
            editorial ? "font-editorial font-medium" : "font-display font-semibold"
          )}
        >
          {title}
        </h2>
        {intro && (
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
