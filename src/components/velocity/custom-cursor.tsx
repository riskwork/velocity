"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Interactive custom cursor with a magnetic ring + precise dot.
 * Ring lags behind the pointer and expands over interactive elements.
 * Disabled on touch / coarse pointers.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 60 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 60 });
  const raf = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    // defer to avoid a synchronous setState inside the effect body
    const id = requestAnimationFrame(() => setEnabled(true));
    document.documentElement.classList.add("cursor-none-desktop");

    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
      });
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      if (
        t.closest(
          "a, button, [data-cursor='hover'], input, textarea, select, [role='button']"
        )
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);

    return () => {
      cancelAnimationFrame(id);
      document.documentElement.classList.remove("cursor-none-desktop");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      cancelAnimationFrame(raf.current);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.div
          animate={{
            width: hovering ? 56 : 34,
            height: hovering ? 56 : 34,
            opacity: down ? 0.6 : 1,
            borderColor: hovering
              ? "rgba(0,240,255,0.9)"
              : "rgba(31,182,255,0.6)",
            boxShadow: hovering
              ? "0 0 28px rgba(0,240,255,0.55)"
              : "0 0 16px rgba(31,182,255,0.35)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[2px]"
        />
      </motion.div>
      <motion.div style={{ x: dotX, y: dotY }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale: down ? 0.6 : 1, opacity: hovering ? 0.4 : 1 }}
          className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full"
          style={{ background: "#00f0ff", boxShadow: "0 0 10px #00f0ff" }}
        />
      </motion.div>
    </div>
  );
}
