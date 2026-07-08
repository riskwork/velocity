"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useUI } from "./ui-store";
import { toast } from "sonner";

export function AuthDialog() {
  const { authOpen, authMode, closeAuth, setAuthMode } = useUI();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuth();
    };
    if (authOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [authOpen, closeAuth]);

  useEffect(() => {
    if (authOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [authOpen]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      closeAuth();
      toast.success(
        authMode === "login"
          ? "Welcome back to VELOCITY"
          : "Account created — welcome to VELOCITY"
      );
    }, 1100);
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-2xl"
            onClick={closeAuth}
          />

          {/* floating glass window */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative w-full max-w-md overflow-hidden rounded-[28px] glass-strong p-1"
            style={{ transformPerspective: 1200 }}
          >
            {/* glow accents */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(31,182,255,0.35),transparent_60%)] blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.32),transparent_60%)] blur-2xl" />

            <div className="relative rounded-[24px] bg-black/20 p-7 sm:p-8">
              <button
                onClick={closeAuth}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {/* mode toggle */}
              <div className="mb-6 flex rounded-full border border-white/10 bg-white/5 p-1">
                {(["login", "register"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setAuthMode(m)}
                    className="relative flex-1 rounded-full py-2 text-sm font-semibold transition-colors"
                  >
                    {authMode === m && (
                      <motion.span
                        layoutId="auth-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-cyan"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      />
                    )}
                    <span
                      className={
                        "relative z-10 " +
                        (authMode === m ? "text-[#02121c]" : "text-white/70")
                      }
                    >
                      {m === "login" ? "Sign In" : "Create Account"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  {authMode === "login"
                    ? "Welcome back, driver"
                    : "Join the grid"}
                </h2>
                <p className="mt-1 text-sm text-white/50">
                  {authMode === "login"
                    ? "Sign in to access your dashboard and garage."
                    : "Create your VELOCITY account in under a minute."}
                </p>
              </div>

              <form onSubmit={submit} className="space-y-4">
                {authMode === "register" && (
                  <Field
                    icon={<User className="h-4 w-4" />}
                    type="text"
                    placeholder="Full name"
                    required
                  />
                )}
                <Field
                  icon={<Mail className="h-4 w-4" />}
                  type="email"
                  placeholder="Email address"
                  required
                />
                <Field
                  icon={<Lock className="h-4 w-4" />}
                  type="password"
                  placeholder="Password"
                  required
                />

                {authMode === "login" && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex cursor-pointer items-center gap-2 text-white/60">
                      <input
                        type="checkbox"
                        className="h-3.5 w-3.5 rounded border-white/20 bg-white/5 accent-cyan"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      className="font-medium text-cyan hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-electric via-cyan to-electric px-6 py-3.5 text-sm font-bold text-[#02121c] shadow-[0_12px_40px_-10px_rgba(31,182,255,0.7)] transition-all hover:shadow-[0_16px_50px_-8px_rgba(0,240,255,0.85)] disabled:opacity-70"
                >
                  {loading ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#02121c]/40 border-t-[#02121c]" />
                  ) : (
                    <>
                      {authMode === "login" ? "Sign In" : "Create Account"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>

              {/* divider */}
              <div className="my-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-white/30">
                <span className="hairline flex-1" />
                or continue with
                <span className="hairline flex-1" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <SocialButton label="Google" />
                <SocialButton label="Apple" />
              </div>

              <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[0.7rem] text-white/40">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald" />
                Secured with 256-bit encryption · 2FA ready
              </p>

              <div className="mt-3 flex items-center justify-center gap-1 text-xs text-white/50">
                <Sparkles className="h-3.5 w-3.5 text-purple" />
                <span>First 7 days free · Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  icon,
  ...props
}: { icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition-colors focus-within:border-cyan/50 focus-within:bg-white/8">
      <span className="text-white/40 transition-colors group-focus-within:text-cyan">
        {icon}
      </span>
      <input
        {...props}
        className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
      />
    </label>
  );
}

function SocialButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white"
    >
      {label}
    </button>
  );
}
