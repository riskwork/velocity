"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  cr: number;
  cg: number;
  cb: number;
  life: number;
};

/**
 * Cinematic floating light-particle field rendered on a canvas.
 * Particles drift slowly, twinkle, and emit a soft additive glow.
 * Pointer creates a gentle repulsion for a subtle interactive feel.
 */
export function ParticleField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointer = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;

    const palette: [number, number, number][] = [
      [31, 182, 255],
      [0, 240, 255],
      [176, 38, 255],
    ];

    function spawn(): Particle {
      const c = palette[Math.floor(Math.random() * palette.length)]!;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18 - 0.05,
        r: Math.random() * 1.8 + 0.6,
        cr: c[0],
        cg: c[1],
        cb: c[2],
        life: Math.random(),
      };
    }

    function resize() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = Math.min(110, Math.floor((w * h) / 17000));
      particles = new Array(density).fill(0).map(() => spawn());
    }

    function step() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        const dx = p.x - pointer.current.x;
        const dy = p.y - pointer.current.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 18000) {
          const f = (1 - dist2 / 18000) * 0.6;
          const d = Math.sqrt(dist2) || 1;
          p.vx += (dx / d) * f * 0.05;
          p.vy += (dy / d) * f * 0.05;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.life += 0.005;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const twinkle = 0.45 + Math.sin(p.life * 6) * 0.35;
        const r = p.r;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 9);
        grad.addColorStop(0, `rgba(${p.cr},${p.cg},${p.cb},${0.9 * twinkle})`);
        grad.addColorStop(0.4, `rgba(${p.cr},${p.cg},${p.cb},${0.25 * twinkle})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255,255,255,${0.85 * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.current.x = e.clientX - rect.left;
      pointer.current.y = e.clientY - rect.top;
    }
    function onLeave() {
      pointer.current.x = -9999;
      pointer.current.y = -9999;
    }

    resize();
    step();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
