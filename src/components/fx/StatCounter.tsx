"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** Counts up from zero when scrolled into view. Server-renders the final value. */
export function StatCounter({
  value,
  format = "plain",
  suffix = "",
  prefix = "",
  className = "",
}: {
  value: number;
  format?: "plain" | "compact";
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
      onComplete: () => setDisplay(null),
    });
    return () => controls.stop();
  }, [inView, value]);

  const n = display ?? value;
  const text = format === "compact" ? compact.format(display === null ? value : Math.round(n)) : Math.round(n).toLocaleString("en-IN");
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}
