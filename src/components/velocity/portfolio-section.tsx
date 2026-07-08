"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Maximize2, Clock, Eye } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

type Item = {
  src: string;
  video?: string;
  title: string;
  tag: string;
  category: "Circuits" | "Cockpit" | "Tech" | "Open World";
  span: string;
  duration: string;
  views: string;
};

const ITEMS: Item[] = [
  {
    src: "/hero-car.png",
    video: "/gallery/apex-gt.mp4",
    title: "Apex GT — Neon Showroom",
    tag: "Cinematic",
    category: "Circuits",
    span: "md:col-span-2 md:row-span-2",
    duration: "1:24",
    views: "2.1M",
  },
  {
    src: "/gallery/city-race.png",
    video: "/gallery/neo-tokyo.mp4",
    title: "Neo Tokyo Night Run",
    tag: "Highlights",
    category: "Open World",
    span: "",
    duration: "3:48",
    views: "880K",
  },
  {
    src: "/gallery/cockpit.png",
    video: "/gallery/cockpit-pov.mp4",
    title: "Cockpit Telemetry POV",
    tag: "Onboard",
    category: "Cockpit",
    span: "",
    duration: "2:05",
    views: "640K",
  },
  {
    src: "/gallery/mountain-pass.png",
    video: "/gallery/mountain-pass.mp4",
    title: "Alpine Pass at Dusk",
    tag: "Cinematic",
    category: "Open World",
    span: "md:col-span-2",
    duration: "4:12",
    views: "1.4M",
  },
  {
    src: "/gallery/tech-grid.png",
    video: "/gallery/data-stream.mp4",
    title: "Data Stream — Live HUD",
    tag: "Tech",
    category: "Tech",
    span: "",
    duration: "0:48",
    views: "320K",
  },
  {
    src: "/gallery/city-race.png",
    video: "/gallery/rain-sector.mp4",
    title: "Rain Sector Analysis",
    tag: "Tech",
    category: "Tech",
    span: "",
    duration: "2:30",
    views: "510K",
  },
];

const FILTERS = ["All", "Circuits", "Open World", "Cockpit", "Tech"] as const;

export function PortfolioSection() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const items =
    active === "All" ? ITEMS : ITEMS.filter((i) => i.category === active);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="The Garage"
            title={
              <>
                Replays, builds &{" "}
                <span className="text-gradient-electric">winning lines</span>
              </>
            }
            description="A living gallery of the community's most cinematic moments — filter by what moves you."
          />

          {/* filters */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors " +
                  (active === f
                    ? "text-[#02121c]"
                    : "text-white/65 hover:text-white")
                }
              >
                {active === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-cyan"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={
                  "group relative overflow-hidden rounded-3xl glass " + item.span
                }
              >
                {item.video ? (
                  <video
                    src={item.video}
                    poster={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* hover play (image items only) */}
                {!item.video && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md">
                      <Play className="h-5 w-5 fill-current text-white" />
                    </span>
                  </div>
                )}

                {/* meta */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="chip !py-1 !px-2.5 !text-[0.6rem]">
                    {item.tag}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[0.6rem] text-white/70 backdrop-blur-md">
                    <Clock className="h-3 w-3" />
                    {item.duration}
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-between text-xs text-white/55">
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-3 w-3" />
                      {item.views} views
                    </span>
                    <Maximize2 className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
