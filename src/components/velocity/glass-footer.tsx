"use client";

import { motion } from "framer-motion";
import {
  Gauge,
  Twitter,
  Youtube,
  Instagram,
  Twitch,
  Github,
  Mail,
  ArrowUp,
} from "lucide-react";
import { useUI } from "./ui-store";

const COLUMNS = [
  {
    title: "Platform",
    links: ["Features", "Services", "Pricing", "Garage", "Replay Studio"],
  },
  {
    title: "Community",
    links: ["Esports", "Crews", "Marketplace", "Forums", "Creators"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Partners", "Contact"],
  },
  {
    title: "Support",
    links: ["Help Center", "System Status", "Bug Bounty", "Terms", "Privacy"],
  },
];

const SOCIAL = [
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
  { icon: Twitch, label: "Twitch" },
  { icon: Instagram, label: "Instagram" },
  { icon: Github, label: "GitHub" },
];

export function GlassFooter() {
  const openAuth = useUI((s) => s.openAuth);

  return (
    <footer className="relative mt-auto">
      {/* top hairline glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        {/* newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl glass p-7 sm:p-9 lg:flex-row lg:items-center"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Join the pit-wall briefing
            </h3>
            <p className="mt-1 text-sm text-white/55">
              Patch notes, season drops and behind-the-scenes — once a week, no spam.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2"
          >
            <label className="group flex flex-1 items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-4 py-3 transition-colors focus-within:border-cyan/50">
              <Mail className="h-4 w-4 text-white/40 transition-colors group-focus-within:text-cyan" />
              <input
                type="email"
                required
                placeholder="driver@velocity.gg"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-electric to-cyan px-6 py-3 text-sm font-bold text-[#02121c] shadow-[0_10px_30px_-8px_rgba(31,182,255,0.6)] transition-shadow hover:shadow-[0_14px_40px_-8px_rgba(0,240,255,0.8)]"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

        {/* main grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* brand */}
          <div className="col-span-2 md:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5">
                <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(31,182,255,0.55),transparent_60%)]" />
                <Gauge className="relative h-5 w-5 text-cyan" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  VELOCITY
                </span>
                <span className="text-[0.55rem] uppercase tracking-[0.35em] text-white/40">
                  Premium Racing
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              A next-generation cinematic racing platform engineered for speed,
              precision and luxury. Built for drivers, by drivers.
            </p>

            <div className="mt-5 flex gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/5 text-white/60 transition-all hover:border-cyan/40 hover:text-cyan"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/65 transition-colors hover:text-cyan"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/40">
            <span>© {new Date().getFullYear()} VELOCITY Interactive. All rights reserved.</span>
            <a href="#" className="hover:text-white/70">Terms</a>
            <a href="#" className="hover:text-white/70">Privacy</a>
            <a href="#" className="hover:text-white/70">Cookies</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => openAuth("login")}
              className="text-xs font-medium text-white/50 transition-colors hover:text-white"
            >
              Sign in
            </button>
            <span className="h-3 w-px bg-white/15" />
            <span className="flex items-center gap-1.5 text-xs text-white/40">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald" />
              All systems operational
            </span>
            <a
              href="#top"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/5 text-white/60 transition-all hover:border-cyan/40 hover:text-cyan"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
