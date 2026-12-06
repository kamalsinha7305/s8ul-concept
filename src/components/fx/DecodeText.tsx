"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$/\\<>_-=+*";

/**
 * "Decrypts" text into place: characters cycle through glyphs before locking in, left to right.
 * Server-renders the final text so it is readable without JavaScript and for screen readers.
 */
export function DecodeText({ text, className = "", speed = 28, delay = 0 }: { text: string; className?: string; speed?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let timer = 0;
    const total = text.length;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        frame++;
        const locked = Math.floor(frame / 2);
        setOut(
          text
            .split("")
            .map((ch, i) => (i < locked || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
        if (locked >= total) window.clearInterval(timer);
      }, speed);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [inView, text, speed, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
