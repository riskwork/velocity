"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Radar,
  Cloud,
  ShieldCheck,
  Layers,
  Sparkles,
  Gauge,
  Network,
} from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { TiltCard } from "./ui/tilt-card";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: Cpu,
    title: "Real-time Physics Engine",
    desc: "Sub-millisecond tire, aero and suspension simulation tuned by championship engineers for track-grade realism.",
    color: "#1fb6ff",
    span: "lg:col-span-3",
  },
  {
    icon: Radar,
    title: "Adaptive AI Opponents",
    desc: "Rivals learn your lines and pressure your braking zones in real time.",
    color: "#00f0ff",
    span: "lg:col-span-3",
  },
  {
    icon: Cloud,
    title: "Cross-platform Cloud Sync",
    desc: "Your garage, setups and telemetry follow you across every device — instantly.",
    color: "#b026ff",
    span: "lg:col-span-2",
  },
  {
    icon: ShieldCheck,
    title: "Anti-cheat Shield",
    desc: "Kernel-grade integrity for fair, ranked competition.",
    color: "#10d98a",
    span: "lg:col-span-2",
  },
  {
    icon: Layers,
    title: "Track Forge",
    desc: "Build, share and race community circuits in the built-in editor.",
    color: "#ff5a6a",
    span: "lg:col-span-2",
  },
  {
    icon: Gauge,
    title: "Live Telemetry HUD",
    desc: "Overlay 40+ data channels, heat-maps and sector deltas during every lap.",
    color: "#1fb6ff",
    span: "lg:col-span-4",
  },
  {
    icon: Network,
    title: "Low-latency Netcode",
    desc: "Dedicated regional servers keep rollbacks invisible under 40ms worldwide.",
    color: "#00f0ff",
    span: "lg:col-span-3",
  },
  {
    icon: Sparkles,
    title: "Cinematic Replay Studio",
    desc: "Direct multi-cam replays with depth-of-field, motion blur and lens flare.",
    color: "#b026ff",
    span: "lg:col-span-3",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Platform"
          title={
            <>
              Engineering built for the{" "}
              <span className="text-gradient-electric">last millisecond</span>
            </>
          }
          description="Every system in VELOCITY is engineered around one obsession — the feeling of total control at the absolute limit of grip."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={cn("group", f.span)}
            >
              <TiltCard className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 glow-ring">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: f.color }}
                  />
                  <div className="relative flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-2xl border border-white/12"
                      style={{ background: `${f.color}1f` }}
                    >
                      <f.icon className="h-5 w-5" style={{ color: f.color }} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {f.title}
                    </h3>
                  </div>
                  <p className="relative mt-4 text-sm leading-relaxed text-white/55">
                    {f.desc}
                  </p>
                  <div className="relative mt-5 flex items-center gap-1.5 text-xs font-medium text-white/40 transition-colors group-hover:text-cyan">
                    <span>Explore module</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
