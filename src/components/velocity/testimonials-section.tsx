"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

type T = {
  name: string;
  role: string;
  initials: string;
  color: string;
  quote: string;
  rating: number;
};

const ITEMS: T[] = [
  {
    name: "Kenji Watanabe",
    role: "S-tier Sim Racer · Tokyo",
    initials: "KW",
    color: "#1fb6ff",
    quote:
      "VELOCITY is the first platform where the physics actually talk back. The telemetry HUD shaved three tenths off my qualifying pace in a weekend.",
    rating: 5,
  },
  {
    name: "Amara Okafor",
    role: "Esports Broadcast Lead",
    initials: "AO",
    color: "#b026ff",
    quote:
      "The Replay Studio is genuinely film-grade. We broadcast a full season without touching another tool — multi-cam, motion blur, lens flare, all live.",
    rating: 5,
  },
  {
    name: "Lukas Brandt",
    role: "Hypercar Collector · Munich",
    initials: "LB",
    color: "#00f0ff",
    quote:
      "The garage detail is unreal. My digital 919 lives in here and it feels more alive than the one in my climate-controlled storage.",
    rating: 5,
  },
  {
    name: "Sofia Reyes",
    role: "Crew Captain · Velocity GP",
    initials: "SR",
    color: "#10d98a",
    quote:
      "Crew lobbies and private broadcasts changed how we practice. Our squad went from top 500 to a podium in two seasons.",
    rating: 5,
  },
  {
    name: "Marcus Lindqvist",
    role: "Setup Marketplace Creator",
    initials: "ML",
    color: "#ff5a6a",
    quote:
      "I made more from selling championship setups in a month than a year of sponsorships. The creator revenue model is the real deal.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Indie Racing Streamer",
    initials: "PN",
    color: "#1fb6ff",
    quote:
      "Every scroll feels like a game launcher. My viewers stay longer because the whole interface is just… cinematic. It converts.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Voices"
          title={
            <>
              Loved by drivers,{" "}
              <span className="text-gradient-electric">creators & crews</span>
            </>
          }
          description="Over 2.4 million drivers call VELOCITY home. Here's what the front of the grid says."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl glass p-7 glow-ring"
            >
              <Quote
                className="absolute right-6 top-6 h-10 w-10 text-white/5 transition-colors group-hover:text-white/10"
                aria-hidden
              />
              <div className="relative flex items-center gap-1 text-cyan">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="relative mt-4 flex-1 text-[0.95rem] leading-relaxed text-white/75">
                “{t.quote}”
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full font-display text-sm font-bold text-[#02121c]"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}, #ffffff40)`,
                  }}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/45">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
