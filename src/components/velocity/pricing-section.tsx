"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Crown, Rocket, Building2, Sparkles } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { useUI } from "./ui-store";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  icon: typeof Zap;
  tagline: string;
  monthly: number;
  yearly: number;
  features: string[];
  accent: string;
  glow: string;
  featured?: boolean;
  cta: string;
};

const PLANS: Plan[] = [
  {
    name: "Rookie",
    icon: Rocket,
    tagline: "For your first laps",
    monthly: 0,
    yearly: 0,
    accent: "#10d98a",
    glow: "rgba(16,217,138,0.25)",
    cta: "Start free",
    features: [
      "Access to 12 base circuits",
      "30 cars from the rookie garage",
      "Single-player career",
      "720p replays",
      "Community forums",
    ],
  },
  {
    name: "Pro",
    icon: Zap,
    tagline: "For serious sim racers",
    monthly: 19,
    yearly: 15,
    accent: "#1fb6ff",
    glow: "rgba(31,182,255,0.4)",
    featured: true,
    cta: "Go Pro",
    features: [
      "All 180+ circuits + DLC",
      "Full 300+ car garage",
      "Ranked esports ladder",
      "4K cinematic replays",
      "Live telemetry HUD",
      "Cloud setup sync",
      "Priority servers",
    ],
  },
  {
    name: "Elite",
    icon: Crown,
    tagline: "For champions & creators",
    monthly: 39,
    yearly: 31,
    accent: "#b026ff",
    glow: "rgba(176,38,255,0.4)",
    cta: "Become Elite",
    features: [
      "Everything in Pro",
      "AI co-driver + voice calls",
      "Replay Studio (multi-cam)",
      "Setup marketplace revenue",
      "Private crew lobbies",
      "Early access to seasons",
      "Dedicated VIP support",
    ],
  },
  {
    name: "Fleet",
    icon: Building2,
    tagline: "For teams & brands",
    monthly: 99,
    yearly: 79,
    accent: "#00f0ff",
    glow: "rgba(0,240,255,0.35)",
    cta: "Contact sales",
    features: [
      "Everything in Elite",
      "Up to 25 team seats",
      "White-label lobbies",
      "Branded events & broadcasts",
      "Analytics dashboard",
      "Dedicated account manager",
      "SLA & audit logs",
    ],
  },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(true);
  const openAuth = useUI((s) => s.openAuth);

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(31,182,255,0.14),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Plans"
          title={
            <>
              Choose your{" "}
              <span className="text-gradient-electric">starting grid</span>
            </>
          }
          description="Transparent pricing. Cancel anytime. All plans include the full cinematic engine — pick how far you want to push."
        />

        {/* toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              !yearly ? "text-white" : "text-white/45"
            )}
          >
            Monthly
          </span>
          <button
            onClick={() => setYearly((v) => !v)}
            className="relative h-8 w-16 rounded-full border border-white/12 bg-white/5 p-1"
            aria-label="Toggle billing period"
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={cn(
                "block h-6 w-6 rounded-full bg-gradient-to-r from-electric to-cyan shadow-[0_0_16px_rgba(0,240,255,0.6)]",
                yearly ? "ml-auto" : "ml-0"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              yearly ? "text-white" : "text-white/45"
            )}
          >
            Yearly
          </span>
          <span className="chip !py-1 !text-[0.6rem]">
            <Sparkles className="h-3 w-3 text-cyan" />
            Save 20%
          </span>
        </div>

        {/* cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-3xl p-6",
                plan.featured ? "glass-strong" : "glass",
                plan.featured && "ring-1 ring-cyan/40"
              )}
              style={
                plan.featured
                  ? { boxShadow: `0 30px 80px -30px ${plan.glow}` }
                  : undefined
              }
            >
              {plan.featured && (
                <div className="absolute right-5 top-5">
                  <span className="chip !py-1 !text-[0.6rem] !text-[#02121c]" style={{ background: "linear-gradient(90deg,#1fb6ff,#00f0ff)" }}>
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                style={{ background: plan.accent }}
              />

              <div className="relative">
                <span
                  className="grid h-11 w-11 place-items-center rounded-2xl border border-white/12"
                  style={{ background: `${plan.accent}1f` }}
                >
                  <plan.icon className="h-5 w-5" style={{ color: plan.accent }} />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {plan.name}
                </h3>
                <p className="text-sm text-white/50">{plan.tagline}</p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold text-white">
                    ${yearly ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-sm text-white/45">/mo</span>
                </div>
                <p className="mt-1 text-xs text-white/40">
                  {plan.monthly === 0
                    ? "Free forever"
                    : yearly
                    ? "billed annually"
                    : "billed monthly"}
                </p>

                <div className="my-6 hairline" />

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                      <span
                        className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full"
                        style={{ background: `${plan.accent}26` }}
                      >
                        <Check className="h-2.5 w-2.5" style={{ color: plan.accent }} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-7 pt-2">
                <button
                  onClick={() => openAuth("register")}
                  className={cn(
                    "group relative flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 will-flip",
                    plan.featured
                      ? "bg-gradient-to-r from-electric via-cyan to-electric text-[#02121c] shadow-[0_12px_40px_-10px_rgba(31,182,255,0.7)] hover:shadow-[0_16px_50px_-8px_rgba(0,240,255,0.85)]"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  )}
                >
                  {plan.cta}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/40">
          All plans include 7-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
