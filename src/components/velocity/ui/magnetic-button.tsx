"use client";

import { forwardRef, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: "button";
  strength?: number;
  variant?: "primary" | "ghost" | "outline";
};

type MagneticAnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  as: "a";
  strength?: number;
  variant?: "primary" | "ghost" | "outline";
  href: string;
};

/**
 * Magnetic button / link that subtly follows the cursor and springs back.
 * Premium Apple-style micro-interaction.
 */
export function MagneticButton(props: MagneticButtonProps | MagneticAnchorProps) {
  const strength = "strength" in props ? (props.strength ?? 0.4) : 0.4;
  const variant = props.variant ?? "primary";
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    x.set(mx * strength);
    y.set(my * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles: Record<string, string> = {
    primary:
      "text-[#02121c] bg-gradient-to-r from-electric via-cyan to-electric shadow-[0_10px_40px_-10px_rgba(31,182,255,0.7)] hover:shadow-[0_14px_50px_-8px_rgba(0,240,255,0.8)]",
    ghost:
      "text-white/90 bg-white/5 border border-white/12 hover:bg-white/10 backdrop-blur-xl",
    outline:
      "text-white bg-transparent border border-white/20 hover:border-cyan/60 hover:text-white",
  };

  const cls = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 will-flip select-none",
    styles[variant],
    "className" in props ? props.className : ""
  );

  if (props.as === "a") {
    const { as: _as, strength: _s, variant: _v, href, className, ...rest } = props;
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        style={{ x: sx, y: sy }}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={cls}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <span className="relative z-10 inline-flex items-center gap-2">
          {rest.children}
        </span>
      </motion.a>
    );
  }

  const { as: _as, strength: _s, variant: _v, className, ...rest } = props as MagneticButtonProps;
  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cls}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {rest.children}
      </span>
    </motion.button>
  );
}
