"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Cinematic boot/loading screen.
 * Shows a VELOCITY wordmark with an animated progress bar, then fades out.
 * Only plays once per session.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("velocity-booted") === "1") {
      const t = setTimeout(() => {
        setDone(true);
        setProgress(100);
      }, 0);
      return () => clearTimeout(t);
    }
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 9 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("velocity-booted", "1");
        }, 520);
      }
      setProgress(Math.min(100, Math.floor(p)));
    }, 130);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="boot"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,182,255,0.18),transparent_60%)] blur-2xl" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="relative h-10 w-10">
                <div className="absolute inset-0 rounded-xl border border-white/15" />
                <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(31,182,255,0.6),transparent_60%)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-display text-xl font-bold text-white">V</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  VELOCITY
                </span>
                <span className="text-[0.6rem] uppercase tracking-[0.4em] text-white/40">
                  v1.0
                </span>
              </div>
            </div>

            {/* progress */}
            <div className="relative h-px w-64 overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-electric via-cyan to-purple"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex w-64 items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.25em] text-white/45">
              <span>Initializing engine</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
