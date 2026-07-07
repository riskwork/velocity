"use client";

import { motion } from "framer-motion";
import { Car, Wrench, Trophy, Radio, Map, Bot } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { MagneticButton } from "./ui/magnetic-button";

const SERVICES = [
  {
    icon: Car,
    title: "Garage & Tuning",
    desc: "Own, tune and personalize 300+ hypercars. Swap engines, aero, livery and telemetry presets.",
    points: ["Deep customization", "Paint booth", "Setup sharing"],
    accent: "from-electric/30 to-transparent",
  },
  {
    icon: Trophy,
    title: "Ranked Esports",
    desc: "Climb a global ladder across weekly sanctioned events with real prize pools.",
    points: ["Global ladder", "Weekly events", "Prize pools"],
    accent: "from-purple/30 to-transparent",
  },
  {
    icon: Map,
    title: "Open World",
    desc: "Cruise a living 1:1 open world — day/night cycles, dynamic weather, traffic and rivals.",
    points: ["1:1 city map", "Dynamic weather", "Photo mode"],
    accent: "from-cyan/30 to-transparent",
  },
  {
    icon: Bot,
    title: "AI Co-driver",
    desc: "A voice co-driver reads corners, deltas and strategy in real time as you push limits.",
    points: ["Voice calls", "Strategy brain", "Custom persona"],
    accent: "from-emerald/30 to-transparent",
  },
  {
    icon: Radio,
    title: "Crew & Clubs",
    desc: "Form crews, run private lobbies, host events and broadcast races to your community.",
    points: ["Crew lobbies", "Live broadcast", "Club stats"],
    accent: "from-electric/30 to-transparent",
  },
  {
    icon: Wrench,
    title: "Pro Setup Marketplace",
    desc: "Buy and sell championship-winning setups from top sim racers around the globe.",
    points: ["Verified setups", "Creator revenue", "Track packs"],
    accent: "from-purple/30 to-transparent",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.12),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Services"
            title={
              <>
                Everything a serious{" "}
                <span className="text-gradient-electric">driver needs</span>
              </>
            }
            description="From the first lap to the podium — VELOCITY bundles the full racing lifestyle into one cinematic platform."
          />
          <MagneticButton as="a" href="#pricing" variant="outline" className="shrink-0">
            See plans
          </MagneticButton>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-3xl glass p-7 glow-ring"
            >
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${s.accent} blur-2xl opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-white/5">
                  <s.icon className="h-6 w-6 text-cyan" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {s.desc}
                </p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-white/65"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00f0ff]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-6 flex items-center justify-between border-t border-white/8 pt-4">
                <span className="text-xs uppercase tracking-wider text-white/40">
                  Included in Pro
                </span>
                <span className="text-sm font-semibold text-cyan">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
