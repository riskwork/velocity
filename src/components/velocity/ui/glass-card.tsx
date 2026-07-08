"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "strong" | "dark";
  sheen?: boolean;
  glow?: boolean;
};

/**
 * Frosted glass panel — the foundational surface of the VELOCITY design system.
 * variants: default (soft), strong (opaque), dark (navbar/footer/dashboard)
 */
export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", sheen = false, glow = false, children, ...props }, ref) => {
    const base =
      variant === "strong"
        ? "glass-strong"
        : variant === "dark"
        ? "glass-dark"
        : "glass";
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-3xl",
          base,
          sheen && "glass-sheen",
          glow && "glow-ring",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
