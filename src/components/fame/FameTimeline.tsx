"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring } from "motion/react";
import { fireConfetti } from "@/components/fx/Confetti";
import { useGame } from "@/components/providers/GameProvider";
import type { FameEntry, FameKind } from "@/data/hall-of-fame";
import { cn } from "@/lib/format";

const KIND: Record<FameKind, { label: string; icon: string; color: string; ring: string }> = {
  title: { label: "Title", icon: "🏆", color: "text-gold", ring: "border-gold/60 bg-gold/10" },
  award: { label: "Award", icon: "✦", color: "text-soul", ring: "border-soul/60 bg-soul/10" },
  milestone: { label: "Milestone", icon: "◆", color: "text-neon", ring: "border-neon/60 bg-neon/10" },
};

function EntryCard({ e, side }: { e: FameEntry; side: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const k = KIND[e.kind];

  // A small burst for the five titles stitched onto the jersey.
  useEffect(() => {
    if (!inView || !e.jerseyStar || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    fireConfetti({ x: r.left + r.width / 2, y: r.top + 20, count: 36, spread: 45 });
  }, [inView, e.jerseyStar]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: side === "left" ? -50 : 50, rotateY: side === "left" ? 12 : -12 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:800px]"
    >
      <a
        href={e.source}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "hud group block p-5 transition-[filter] hover:drop-shadow-[0_0_16px_rgb(255_196_77/0.25)]",
          e.kind === "title" && "shine [--hud-border:linear-gradient(140deg,rgb(255_196_77/0.7),rgb(255_255_255/0.06)_45%,rgb(255_196_77/0.35))]",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className={cn("flex items-center gap-2 font-hud text-[0.65rem] font-bold uppercase tracking-[0.2em]", k.color)}>
            <span aria-hidden>{k.icon}</span>
            {e.title}
          </span>
          {e.jerseyStar ? (
            <span className="flex items-center gap-1 bg-gold px-1.5 py-0.5 font-hud text-[0.55rem] font-bold uppercase tracking-[0.16em] text-ink">★ On the jersey</span>
          ) : null}
        </div>
        <p className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight transition-colors group-hover:text-white md:text-3xl">{e.event}</p>
        {e.detail ? <p className="mt-2 text-sm text-mute">{e.detail}</p> : null}
        <div className="mt-3 flex flex-wrap items-center gap-2 font-hud text-[0.68rem] uppercase tracking-[0.12em]">
          {e.game ? <span className="bg-white/5 px-2 py-0.5 text-text/80">{e.game}</span> : null}
          {e.team ? <span className="bg-white/5 px-2 py-0.5 text-neon">{e.team}</span> : null}
          <span className="ml-auto text-white/30 transition-colors group-hover:text-neon">Source ↗</span>
        </div>
      </a>
    </motion.div>
  );
}

export function FameTimeline({ entries }: { entries: FameEntry[] }) {
  const [kind, setKind] = useState<FameKind | "all">("all");
  const track = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const reachedEnd = useInView(end, { once: true });
  const { unlock } = useGame();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (reachedEnd) unlock("historian");
  }, [reachedEnd, unlock]);

  // Group by year; cards alternate sides down the whole timeline.
  const years = useMemo(() => {
    const list = entries.filter((e) => kind === "all" || e.kind === kind).sort((a, b) => a.year - b.year);
    const map = new Map<number, { e: FameEntry; side: "left" | "right" }[]>();
    list.forEach((e, i) => map.set(e.year, [...(map.get(e.year) ?? []), { e, side: i % 2 === 0 ? "left" : "right" }]));
    return [...map.entries()];
  }, [entries, kind]);

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {(["all", "title", "award", "milestone"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={cn("btn !px-3.5 !py-2 !text-[0.7rem]", kind === k ? "btn-primary" : "btn-ghost")}
          >
            {k === "all" ? "Everything" : `${KIND[k].icon} ${KIND[k].label}s`}
            <span className="opacity-60">{k === "all" ? entries.length : entries.filter((e) => e.kind === k).length}</span>
          </button>
        ))}
      </div>

      <div ref={track} className="relative">
        {/* Spine: dim track plus a glowing fill that follows the scroll */}
        <div className="absolute bottom-0 left-4 top-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" aria-hidden />
        <motion.div
          className="absolute bottom-0 left-4 top-0 w-[2px] origin-top bg-gradient-to-b from-neon via-gold to-soul shadow-[0_0_14px_var(--color-neon)] md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: progress }}
          aria-hidden
        />

        <div className="space-y-20">
          {years.map(([year, list]) => (
            <section key={year} aria-label={String(year)} className="relative">
              <div className="relative z-10 mb-8 flex justify-start pl-10 md:justify-center md:pl-0">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-ink px-4 font-display text-6xl font-black leading-none text-white [text-shadow:0_0_30px_rgb(185_246_60/0.35)] md:text-7xl"
                >
                  {year}
                </motion.span>
              </div>
              <div className="space-y-8">
                {list.map(({ e, side }) => {
                  return (
                    <div key={e.id} className="relative grid items-center md:grid-cols-2 md:gap-16">
                      {/* Node on the spine */}
                      <span
                        className={cn(
                          "absolute left-4 top-6 z-10 grid size-7 -translate-x-1/2 place-items-center border text-xs md:left-1/2",
                          KIND[e.kind].ring,
                        )}
                        style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }}
                        aria-hidden
                      />
                      <div className={cn("pl-12 md:pl-0", side === "right" && "md:col-start-2")}>
                        <EntryCard e={e} side={side} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div ref={end} className="mt-24 text-center">
        <p className="label">To be continued</p>
        <p className="mt-2 font-display text-5xl font-black uppercase md:text-7xl">
          Next chapter: <span className="text-neon">loading</span>
          <span className="boot-caret text-neon">_</span>
        </p>
      </div>
    </div>
  );
}
