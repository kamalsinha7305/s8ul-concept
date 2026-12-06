import { StatCounter } from "@/components/fx/StatCounter";
import { RevealGroup, RevealItem } from "@/components/fx/Reveal";

export interface Stat {
  value: number;
  label: string;
  format?: "plain" | "compact";
  suffix?: string;
  prefix?: string;
  note?: string;
}

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden border border-edge bg-edge md:grid-cols-3 lg:grid-cols-5">
      {stats.map((s, i) => (
        <RevealItem key={s.label} className="group relative bg-ink p-6 md:p-8">
          <span className="label absolute right-4 top-4 !text-[0.6rem] text-white/25">0{i + 1}</span>
          <p className="font-display text-5xl font-extrabold text-white transition-colors group-hover:text-neon md:text-6xl">
            <StatCounter value={s.value} format={s.format} suffix={s.suffix} prefix={s.prefix} />
          </p>
          <p className="label mt-2 !text-text/80">{s.label}</p>
          {s.note ? <p className="mt-1 text-xs text-mute">{s.note}</p> : null}
          <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon transition-all duration-500 group-hover:w-full" aria-hidden />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
