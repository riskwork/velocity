"use client";

import { ParticleField } from "./particle-field";

/**
 * Persistent cinematic background: particle field + ambient glows + grid.
 * Sits behind all content (fixed, -z-10).
 */
export function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
      {/* base vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(31,182,255,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(176,38,255,0.10),transparent_55%)]" />

      {/* drifting grid */}
      <div className="absolute inset-0 bg-grid-drift opacity-[0.35]" />

      {/* particle field */}
      <ParticleField />

      {/* noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />

      {/* top + bottom fade for depth */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050505] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
    </div>
  );
}
