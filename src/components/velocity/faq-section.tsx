"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Do I need a racing wheel to enjoy VELOCITY?",
    a: "Not at all. VELOCITY is fully playable on controller, keyboard and wheel. Force-feedback wheels unlock the deepest physics, but every input method is tuned to feel responsive and competitive out of the box.",
  },
  {
    q: "Which platforms and hardware are supported?",
    a: "VELOCITY runs on Windows, macOS, PlayStation, Xbox and via cloud streaming. We target 60 FPS on mid-range hardware and scale up to 4K/120 with ray-traced reflections on high-end GPUs.",
  },
  {
    q: "Can I cancel or change my plan anytime?",
    a: "Yes. Plans are month-to-month or annual and you can upgrade, downgrade, pause or cancel from your dashboard at any time. Annual plans keep their discount for the remainder of the billing cycle.",
  },
  {
    q: "Is there cross-play and cross-progression?",
    a: "Absolutely. Your garage, setups, telemetry and rank sync across every platform via the cloud. You can start a session on console and finish on PC without losing a lap.",
  },
  {
    q: "How does the creator setup marketplace work?",
    a: "Verified creators publish car and track setups. Drivers purchase with in-platform credits or real currency, and creators earn a transparent revenue share paid out monthly — no exclusivity required.",
  },
  {
    q: "Is the esports ladder fair and cheat-free?",
    a: "Ranked events run on dedicated servers with kernel-grade anti-cheat, server-authoritative physics and replay-based auditing. Prize-pool events include live stewarding and telemetry review.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient-electric">answered</span>
            </>
          }
          description="Everything you need to know before you hit the grid. Still curious? Our crew is one message away."
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className={cn(
                  "overflow-hidden rounded-2xl glass transition-colors",
                  isOpen && "ring-1 ring-cyan/30"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/12 bg-white/5 transition-all duration-300",
                      isOpen && "rotate-45 border-cyan/50 bg-cyan/10 text-cyan"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-white/60">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
