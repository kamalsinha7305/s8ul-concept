import { FLAG, type Division } from "@/data/esports";

export function DivisionCard({ d }: { d: Division }) {
  return (
    <article className="hud group relative h-full overflow-hidden p-5" style={{ "--div-accent": d.accent } as React.CSSProperties}>
      <span className="absolute inset-x-0 top-0 h-[3px] bg-[var(--div-accent)] opacity-80" aria-hidden />
      <span
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: d.accent }}
        aria-hidden
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="label !text-[0.6rem]">{d.platform}</p>
          <h3 className="mt-1 font-display text-3xl font-extrabold uppercase leading-[0.9]">{d.game}</h3>
          {d.team ? <p className="mt-1 font-hud text-sm font-bold uppercase tracking-wider" style={{ color: d.accent }}>{d.team}</p> : null}
        </div>
        <div className="flex flex-col items-end gap-1">
          {d.badges?.map((b) => (
            <span key={b} className="whitespace-nowrap border border-white/15 px-1.5 py-0.5 font-hud text-[0.58rem] font-bold uppercase tracking-[0.16em] text-text/80">
              {b}
            </span>
          ))}
        </div>
      </div>

      {d.highlight ? (
        <p className="mt-4 flex gap-2 text-sm text-text/85">
          <span className="text-gold" aria-hidden>
            ▲
          </span>
          {d.highlight}
        </p>
      ) : null}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {d.players.map((p) => (
          <li
            key={p.ign}
            title={p.name ? `${p.name} (${p.country})` : p.country}
            className="flex items-center gap-1.5 bg-white/[0.05] px-2 py-1 font-hud text-xs font-semibold tracking-wide transition-colors group-hover:bg-white/[0.08]"
          >
            <span aria-hidden>{FLAG[p.country] ?? "🏳️"}</span>
            {p.ign}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-edge pt-3 font-hud text-[0.65rem] uppercase tracking-[0.14em] text-mute">
        <span>{d.coach ? `Coach · ${d.coach}` : `${d.players.length} player${d.players.length === 1 ? "" : "s"}`}</span>
        <span>Roster as of {d.asOf}</span>
      </div>
    </article>
  );
}
