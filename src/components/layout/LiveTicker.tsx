"use client";

import Link from "next/link";
import { useLive } from "@/components/providers/LiveProvider";
import { Countdown } from "@/components/ui/TimeAgo";
import { formatCompact } from "@/lib/format";

/** Scrolling "now playing" strip at the very top of every page. */
export function LiveTicker({ names, headlines }: { names: Record<string, string>; headlines: string[] }) {
  const { status, loading } = useLive();
  const live = status?.live ?? [];
  const next = status?.upcoming[0];

  const items: React.ReactNode[] = [];
  if (loading && !status) {
    items.push(<span key="scan">Scanning {Object.keys(names).length} channels for live streams…</span>);
  } else if (live.length) {
    for (const s of live) {
      items.push(
        <Link key={s.videoId} href={`/live?v=${s.videoId}`} className="inline-flex items-center gap-2 hover:text-neon">
          <span className="live-dot" aria-hidden />
          <b className="font-bold text-white">{names[s.channelId] ?? "Live"}</b>
          <span className="max-w-[40ch] truncate text-mute">{s.title}</span>
          {s.viewers ? <span className="text-neon">{formatCompact(s.viewers)} watching</span> : null}
        </Link>,
      );
    }
  } else {
    items.push(
      <span key="none" className="text-mute">
        Nobody&apos;s live right now
      </span>,
    );
    if (next?.scheduledFor) {
      items.push(
        <Link key="next" href="/live" className="inline-flex items-center gap-2 hover:text-neon">
          <span className="text-neon">Next up</span>
          <b className="text-white">{names[next.channelId] ?? "S8UL"}</b>
          <span className="max-w-[36ch] truncate text-mute">{next.title}</span>
          <span className="text-neon">
            T-<Countdown iso={next.scheduledFor} />
          </span>
        </Link>,
      );
    }
  }
  for (const h of headlines) items.push(<span key={h}>{h}</span>);

  // Content is duplicated so the marquee loops seamlessly.
  const row = (dup: boolean) => (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={dup || undefined}>
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-10">
          {it}
          <span className="text-neon/50" aria-hidden>
            ◆
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="group relative flex h-8 items-center overflow-hidden border-b border-edge bg-black/60 font-hud text-[0.72rem] uppercase tracking-[0.14em]">
      <div className="z-10 flex h-full shrink-0 items-center gap-2 bg-neon px-3 font-bold text-ink [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)]">
        {live.length ? <span className="live-dot !bg-ink" aria-hidden /> : null}
        {live.length ? `${live.length} live` : "S8UL feed"}
      </div>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" style={{ "--marquee-duration": `${Math.max(30, items.length * 9)}s` } as React.CSSProperties}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
