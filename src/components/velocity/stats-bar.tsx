"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Users, Trophy, Zap, Globe2 } from "lucide-react";

const PARTNERS = [
  "APEX MOTORSPORTS",
  "NITTO RACING",
  "VELOCE LABS",
  "QUANTUM DYNAMICS",
  "HYPERDRIVE",
  "ECLIPSE GARAGE",
  "VELOCITY GP",
  "CARBON FORGE",
];

const STATS = [
  { icon: Users, value: 2.4, suffix: "M+", label: "Active drivers", color: "#1fb6ff" },
  { icon: Trophy, value: 48, suffix: "", label: "Global events / yr", color: "#b026ff" },
  { icon: Zap, value: 1200, suffix: " hp", label: "Peak performance", color: "#00f0ff" },
  { icon: Globe2, value: 62, suffix: "", label: "Countries online", color: "#10d98a" },
];

export function StatsBar() {
  return (
    <section className="relative py-10">
      {/* marquee */}
      <div className="relative mb-12 overflow-hidden border-y border-white/8 py-5">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#050505] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#050505] to-transparent" />
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-12"
        >
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.3em] text-white/30"
            >
              {p}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof STATS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useMotionValue(0);
  const display = useTransform(count, (v) =>
    stat.value % 1 === 0 ? Math.floor(v).toString() : v.toFixed(1)
  );

  useEffect(() => {
    if (inView) {
      const controls = animate(count, stat.value, {
        duration: 1.6,
        ease: [0.22, 1, 0.36, 1],
      });
      return controls.stop;
    }
  }, [inView, count, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl glass p-6 glow-ring"
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
        style={{ background: stat.color }}
      />
      <div className="relative flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/12"
          style={{ background: `${stat.color}1a` }}
        >
          <stat.icon className="h-5 w-5" style={{ color: stat.color }} />
        </span>
        <div className="flex items-baseline gap-0.5">
          <motion.span className="font-display text-3xl font-bold text-white">
            {display}
          </motion.span>
          <span className="font-display text-xl font-bold text-white/70">
            {stat.suffix}
          </span>
        </div>
      </div>
      <p className="relative mt-3 text-sm text-white/50">{stat.label}</p>
    </motion.div>
  );
}
