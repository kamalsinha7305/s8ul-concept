"use client";

import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/fx/TiltCard";
import { Avatar } from "@/components/ui/Avatar";
import { LiveBadge } from "@/components/ui/LiveBadge";
import { TimeAgo } from "@/components/ui/TimeAgo";
import { cn, formatCompact } from "@/lib/format";
import type { CreatorLite, LiveStream } from "@/lib/types";

export type RosterCreator = CreatorLite & { banner: string | null; realName?: string; lastUpload: string | null };

/** A "player card": rank, avatar, power bar (subscribers relative to the biggest channel), live ring. */
export function CreatorCard({ creator, rank, maxSubs, live }: { creator: RosterCreator; rank: number; maxSubs: number; live?: LiveStream }) {
  const power = creator.subscribers ? Math.max(0.04, creator.subscribers / maxSubs) : 0;
  const official = creator.tags.includes("official");
  const founder = creator.tags.includes("founder");

  return (
    <Link href={`/creators/${creator.slug}`} className="group block" aria-label={`${creator.name}${live ? ", live now" : ""}`}>
      <TiltCard className={cn("hud", live && "[--hud-border:linear-gradient(140deg,#ff2e4d,rgb(255_255_255/0.08)_45%,#ff2e4d)]")}>
        <div className="relative h-24 overflow-hidden">
          {creator.banner ? (
            <Image src={creator.banner} alt="" fill unoptimized sizes="400px" referrerPolicy="no-referrer" className="object-cover opacity-60 transition duration-500 group-hover:scale-110 group-hover:opacity-90" />
          ) : (
            <div className="grid-bg absolute inset-0" />
          )}
          <span className="absolute inset-0 bg-gradient-to-b from-transparent to-panel" />
          <span className="absolute left-3 top-2 font-display text-3xl font-black text-white/25">#{String(rank).padStart(2, "0")}</span>
          {live ? <LiveBadge viewers={live.viewers} className="absolute right-3 top-3" /> : null}
        </div>
        <div className="relative -mt-9 px-4 pb-4">
          <Avatar src={creator.avatar} name={creator.name} size={64} live={Boolean(live)} />
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <p className="font-display text-2xl font-extrabold uppercase leading-none transition-colors group-hover:text-neon">{creator.name}</p>
            {official ? <span className="bg-neon px-1.5 py-0.5 font-hud text-[0.55rem] font-bold uppercase tracking-[0.2em] text-ink">Official</span> : null}
            {founder ? <span className="bg-gold px-1.5 py-0.5 font-hud text-[0.55rem] font-bold uppercase tracking-[0.2em] text-ink">Founder</span> : null}
          </div>
          <p className="mt-1 truncate font-hud text-xs text-mute">@{creator.handle}</p>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="label !text-[0.6rem]">Subscribers</p>
              <p className="font-display text-3xl font-bold leading-none">{formatCompact(creator.subscribers)}</p>
            </div>
            <div className="text-right">
              <p className="label !text-[0.6rem]">Last upload</p>
              <p className="font-hud text-xs text-text/80">{creator.lastUpload ? <TimeAgo iso={creator.lastUpload} /> : "—"}</p>
            </div>
          </div>
          <div className="mt-3" aria-hidden>
            <div className="flex justify-between font-hud text-[0.55rem] uppercase tracking-[0.2em] text-mute">
              <span>Power</span>
              <span>{Math.round(power * 100)}</span>
            </div>
            <div className="mt-1 h-1.5 bg-white/10 [clip-path:polygon(0_0,100%_0,calc(100%-4px)_100%,0_100%)]">
              <div
                className="h-full bg-gradient-to-r from-neon-dim via-neon to-white transition-[width] duration-700 ease-out"
                style={{ width: `${power * 100}%` }}
              />
            </div>
          </div>
        </div>
      </TiltCard>
    </Link>
  );
}
