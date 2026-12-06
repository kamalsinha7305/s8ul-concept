"use client";

import { useEffect, useRef } from "react";

interface ConfettiOptions {
  x?: number; // viewport px; defaults to centre
  y?: number;
  count?: number;
  spread?: number; // degrees
}

const EVENT = "s8ul:confetti";

/** Fire a confetti burst from anywhere (client only). */
export function fireConfetti(opts: ConfettiOptions = {}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.dispatchEvent(new CustomEvent<ConfettiOptions>(EVENT, { detail: opts }));
}

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  r: number;
  vr: number;
  color: string;
  life: number;
}

/** One full-screen canvas shared by every burst. Idle (no animation frame) when nothing is falling. */
export function ConfettiLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let pieces: Piece[] = [];
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = () => {
      const cs = getComputedStyle(document.documentElement);
      return [
        cs.getPropertyValue("--color-neon").trim() || "#b9f63c",
        cs.getPropertyValue("--color-soul").trim() || "#2f7bff",
        "#ffc44d",
        "#ffffff",
        "#ff7a1a",
      ];
    };

    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
      for (const p of pieces) {
        p.vy += 0.32;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        p.life -= 1;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life / 40);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
        ctx.restore();
      }
      raf = pieces.length ? requestAnimationFrame(tick) : 0;
    };

    const onBurst = (e: Event) => {
      const { x = window.innerWidth / 2, y = window.innerHeight / 3, count = 90, spread = 70 } = (e as CustomEvent<ConfettiOptions>).detail ?? {};
      const palette = colors();
      for (let i = 0; i < count; i++) {
        const angle = ((-90 + (Math.random() - 0.5) * spread * 2) * Math.PI) / 180;
        const speed = 7 + Math.random() * 9;
        pieces.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 5 + Math.random() * 6,
          h: 8 + Math.random() * 8,
          r: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          color: palette[i % palette.length],
          life: 90 + Math.random() * 60,
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener(EVENT, onBurst);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(EVENT, onBurst);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[90] h-full w-full" />;
}
