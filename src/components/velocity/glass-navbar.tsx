"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Gauge, ChevronRight } from "lucide-react";
import { useUI } from "./ui-store";
import { MagneticButton } from "./ui/magnetic-button";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Platform", href: "#features" },
  { label: "Services", href: "#services" },
  { label: "Garage", href: "#portfolio" },
  { label: "Plans", href: "#pricing" },
  { label: "Voices", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function GlassNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const openAuth = useUI((s) => s.openAuth);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-5"
      >
        <nav
          className={cn(
            "flex w-full max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled ? "glass-dark shadow-2xl" : "border border-transparent"
          )}
        >
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5 pl-1">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5">
              <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(31,182,255,0.55),transparent_60%)]" />
              <Gauge className="relative h-4.5 w-4.5 text-cyan" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight text-white">
                VELOCITY
              </span>
              <span className="text-[0.55rem] uppercase tracking-[0.35em] text-white/40">
                Premium Racing
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute inset-0 scale-90 rounded-full bg-white/0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:bg-white/8 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => openAuth("login")}
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white sm:inline-flex"
            >
              Sign in
            </button>
            <div className="hidden sm:block">
              <MagneticButton
                as="a"
                href="#pricing"
                variant="primary"
                className="px-5 py-2.5 text-sm"
              >
                Get Started
                <ChevronRight className="h-4 w-4" />
              </MagneticButton>
            </div>
            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col gap-2 glass-strong p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-white">
                  Menu
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-white/40" />
                </a>
              ))}
              <div className="mt-auto flex flex-col gap-3">
                <button
                  onClick={() => {
                    setOpen(false);
                    openAuth("login");
                  }}
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white"
                >
                  Sign in
                </button>
                <MagneticButton
                  as="a"
                  href="#pricing"
                  variant="primary"
                  className="w-full justify-center"
                >
                  Get Started
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
