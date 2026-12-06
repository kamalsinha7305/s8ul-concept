"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: number; // index into the palette
  tw: number; // twinkle phase
}

/**
 * Rising embers that drift away from the cursor, joined by faint links when close.
 * Pauses when off-screen or when the tab is hidden; draws one still frame for reduced motion.
 */
export function ParticleField({ density = 1, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    const palette = () => {
      const cs = getComputedStyle(document.documentElement);
      return [cs.getPropertyValue("--color-neon").trim() || "#b9f63c", cs.getPropertyValue("--color-soul").trim() || "#2f7bff", "#ff7a1a"];
    };
    let colors = palette();

    const spawn = (atBottom: boolean): Particle => ({
      x: Math.random() * w,
      y: atBottom ? h + Math.random() * 40 : Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.15 + Math.random() * 0.55),
      r: 0.6 + Math.random() * 1.8,
      hue: Math.random() < 0.62 ? 0 : Math.random() < 0.7 ? 1 : 2,
      tw: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const target = Math.min(140, Math.floor(((w * h) / 14000) * density));
      particles = Array.from({ length: target }, () => spawn(false));
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // Links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 85 * 85) {
            ctx.strokeStyle = colors[0];
            ctx.globalAlpha = (1 - Math.sqrt(d2) / 85) * 0.12;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      // Embers
      for (const p of particles) {
        const glow = 0.55 + Math.sin(p.tw) * 0.35;
        ctx.globalAlpha = glow;
        ctx.fillStyle = colors[p.hue];
        ctx.shadowColor = colors[p.hue];
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 140) * 0.9;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx = p.vx * 0.94 + (Math.random() - 0.5) * 0.02;
        p.vy = p.vy * 0.94 - 0.03;
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.05;
        if (p.y < -20 || p.x < -30 || p.x > w + 30) Object.assign(p, spawn(true));
      }
    };

    const loop = () => {
      step();
      draw();
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!raf && !reduced) raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVis = () => !document.hidden && start();
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const mo = new MutationObserver(() => (colors = palette()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-godmode"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
