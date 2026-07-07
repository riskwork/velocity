"use client";

import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Rocket } from "lucide-react";
import { MagneticButton } from "./ui/magnetic-button";
import { useUI } from "./ui-store";

export function CtaSection() {
  const openAuth = useUI((s) => s.openAuth);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[36px] glass-strong px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* glow layers */}
          <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(31,182,255,0.4),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.35),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

          <div className="relative">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="chip mx-auto mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-purple" />
              Season 01 · 7-day free trial
            </motion.span>

            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              The grid is waiting.
              <br />
              <span className="text-gradient-electric neon-text">
                Take your mark.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg">
              Join 2.4 million drivers in the most cinematic racing platform ever
              built. No credit card. No friction. Just pure velocity.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                as="a"
                href="#pricing"
                variant="primary"
                className="px-8 py-4 text-base"
              >
                <Rocket className="h-5 w-5" />
                Launch VELOCITY
                <ChevronRight className="h-5 w-5" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#features"
                variant="ghost"
                className="px-7 py-4 text-base"
              >
                Explore the platform
              </MagneticButton>
              <button
                onClick={() => openAuth("register")}
                className="rounded-full px-5 py-4 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                or sign up free →
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-white/40">
              <span>✓ 7-day free trial</span>
              <span>✓ Cancel anytime</span>
              <span>✓ Cross-platform</span>
              <span>✓ 2.4M+ drivers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
