"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ChevronRight, Play, Zap, Activity, Gauge, MapPin } from "lucide-react";
import { MagneticButton } from "./ui/magnetic-button";
import { useUI } from "./ui-store";

export function HeroSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const openAuth = useUI((s) => s.openAuth);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const carX = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), {
    stiffness: 60,
    damping: 18,
  });
  const carY = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 60,
    damping: 18,
  });
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [40, -40]), {
    stiffness: 40,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  // scroll parallax
  const carScrollY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* layered backgrounds */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(31,182,255,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_75%,rgba(176,38,255,0.16),transparent_55%)]" />
        <motion.div
          style={{ x: glowX }}
          className="absolute left-1/2 top-1/3 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.16),transparent_60%)] blur-3xl"
        />
        <div className="absolute inset-0 bg-grid opacity-[0.5]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12"
      >
        {/* Left: copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="chip mb-6"
          >
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald shadow-[0_0_10px_#10d98a]" />
            Season 01 · Now Live
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[3.4rem] font-bold leading-[0.92] tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.6rem]"
          >
            Enter the
            <br />
            <span className="text-gradient-electric neon-text">Velocity</span>
            <br />
            <span className="relative">
              Grid
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-1 left-0 h-1 w-full origin-left bg-gradient-to-r from-electric via-cyan to-purple"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-7 max-w-md text-base leading-relaxed text-white/60 sm:text-lg"
          >
            A next-generation racing platform engineered for speed, precision
            and cinematic luxury. Build your garage, master every circuit, and
            race in a world that feels alive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              as="a"
              href="#pricing"
              variant="primary"
              className="px-7 py-4 text-base"
            >
              Start Racing
              <ChevronRight className="h-5 w-5" />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#portfolio"
              variant="ghost"
              className="px-6 py-4 text-base"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch Trailer
            </MagneticButton>
            <button
              onClick={() => openAuth("register")}
              className="rounded-full px-5 py-4 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              or create account →
            </button>
          </motion.div>

          {/* mini stats row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm"
          >
            {[
              { v: "2.4M+", l: "Active drivers" },
              { v: "180+", l: "Circuits" },
              { v: "4.9★", l: "Player rating" },
            ].map((s) => (
              <div key={s.l} className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-white">
                  {s.v}
                </span>
                <span className="text-xs uppercase tracking-wider text-white/45">
                  {s.l}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: cinematic car + floating telemetry */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={{ x: carX, y: carY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div
              style={{ y: carScrollY }}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] glass p-2"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <video
                  src="/hero-car.mp4"
                  poster="/hero-car.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="VELOCITY hypercar cinematic showcase"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/55 via-transparent to-transparent" />
                {/* scan line */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-cyan/10 to-transparent" style={{ animation: "scan 6s linear infinite" }} />
                </div>
                {/* corner HUD */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald" />
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
                    REC · 4K · 60FPS
                  </span>
                </div>
                <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                  CAM 01 / 08
                </div>
              </div>
            </motion.div>

            {/* floating telemetry panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="absolute -bottom-6 -left-2 w-44 rounded-2xl glass-strong p-4 sm:-left-6"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-white/50">
                  Live Telemetry
                </span>
                <Activity className="h-3.5 w-3.5 text-cyan" />
              </div>
              <div className="flex items-end gap-3">
                <span className="font-display text-3xl font-bold text-white">210</span>
                <span className="mb-1 text-xs text-white/50">mph</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 1.4, delay: 1.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-electric to-cyan"
                />
              </div>
            </motion.div>

            {/* floating perf stats */}
            <motion.div
              initial={{ opacity: 0, y: -20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.25 }}
              className="absolute -right-2 -top-6 hidden w-40 rounded-2xl glass-strong p-4 sm:block"
            >
              <div className="mb-3 flex items-center gap-2">
                <Gauge className="h-3.5 w-3.5 text-purple" />
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-white/50">
                  Specs
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { l: "Power", v: "1,200 hp" },
                  { l: "0-60", v: "2.4s" },
                  { l: "Torque", v: "1,000 Nm" },
                ].map((s) => (
                  <div key={s.l} className="flex items-center justify-between text-xs">
                    <span className="text-white/45">{s.l}</span>
                    <span className="font-mono font-semibold text-white">{s.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* floating location chip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="absolute -bottom-3 right-6 flex items-center gap-2 rounded-full glass-dark px-3 py-2"
            >
              <MapPin className="h-3.5 w-3.5 text-cyan" />
              <span className="text-[0.7rem] font-medium text-white/80">
                Neo Tokyo Circuit
              </span>
              <Zap className="h-3 w-3 text-purple" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.35em] text-white/40">
          Scroll to explore
        </span>
        <div className="flex h-9 w-5 justify-center rounded-full border border-white/15 p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}
