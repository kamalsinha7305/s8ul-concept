/** Two giant rows of game titles scrolling in opposite directions. */
export function GameMarquee({ games }: { games: string[] }) {
  const row = (reverse: boolean, outline: boolean) => (
    <div className="flex overflow-hidden" aria-hidden>
      <div
        className="flex w-max animate-marquee items-center gap-8 pr-8"
        style={{ animationDirection: reverse ? "reverse" : "normal", "--marquee-duration": "60s" } as React.CSSProperties}
      >
        {[...games, ...games].map((g, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={`font-display text-6xl font-black uppercase tracking-tight md:text-8xl ${outline ? "text-stroke" : "text-white/90"}`}
            >
              {g}
            </span>
            <span className="text-3xl text-neon">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative -mx-8 -rotate-2 space-y-2 border-y border-neon/20 bg-black/40 py-6">
      {row(false, false)}
      {row(true, true)}
      <p className="sr-only">S8UL competes in: {games.join(", ")}</p>
    </div>
  );
}
