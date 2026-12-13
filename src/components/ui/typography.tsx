import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("text-foreground", {
  variants: {
    variant: {
      hero: "font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-balance",
      h1: "font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance",
      h2: "font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-balance",
      h3: "font-display text-lg sm:text-xl font-semibold leading-snug tracking-tight",
      lead: "text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-[65ch]",
      body: "text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed",
      muted: "text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed",
      kicker: "text-xs font-medium tracking-wider text-primary",
      mono: "font-mono text-xs tabular-nums text-neutral-600 dark:text-neutral-400",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof textVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function Typography({
  as: Component = "p",
  variant,
  className,
  ...props
}: TypographyProps) {
  return (
    <Component
      className={cn(textVariants({ variant }), className)}
      {...props}
    />
  );
}
