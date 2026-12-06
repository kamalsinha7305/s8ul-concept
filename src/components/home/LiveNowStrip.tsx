"use client";

import Image from "next/image";
import Link from "next/link";
import { useLive } from "@/components/providers/LiveProvider";
import { Avatar } from "@/components/ui/Avatar";
import { LiveBadge } from "@/components/ui/LiveBadge";
import { Countdown } from "@/components/ui/TimeAgo";
import type { CreatorLite } from "@/lib/types";

/** Home-page strip: who is live right now, or what's coming up next. */
export function LiveNowStrip({ creators }: { creators: CreatorLite[] }) {
  const { status, loading } = useLive();
  const byId = new Map(creators.map((c) => [c.channelId, c]));
  const live = status?.live ?? [];
  const upcoming = status?.upcoming ?? [];

  if (loading && !status) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy>
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="hud hud-sm aspect-video animate-pulse opacity-60" />
        ))}
      </div>
    );
  }

  if (live.length === 0) {
    return (
      <div className="hud flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center border border-white/15 font-hud text-xs text-mute">OFF</span>
          <div>
            <p className="font-display text-2xl font-bold uppercase">Nobody&apos;s live right now</p>
            <p className="text-mute">
              We check all {creators.length} channels every couple of minutes. You&apos;ll get a pop-up the moment someone goes live.
            </p>
          </div>
        </div>
        {upcoming[0]?.scheduledFor ? (
          <Link href="/live" className="flex items-center gap-3 border border-neon/30 bg-neon/5 p-3 pr-5 hover:bg-neon/10">
            <Avatar src={byId.get(upcoming[0].channelId)?.avatar ?? null} name={byId.get(upcoming[0].channelId)?.name ?? "S8UL"} size={44} />
            <span>
              <span className="label block !text-neon">Next up · {byId.get(upcoming[0].channelId)?.name}</span>
              <span className="font-display text-2xl font-bold">
                T-<Countdown iso={upcoming[0].scheduledFor} />
              </span>
            </span>
          </Link>
        ) : (
          <Link href="/videos" className="btn btn-ghost">
            Catch up on latest uploads
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {live.slice(0, 8).map((s) => {
        const c = byId.get(s.channelId);
        return (
          <Link key={s.videoId} href={`/live?v=${s.videoId}`} className="group w-[78vw] shrink-0 snap-start sm:w-auto">
            <div className="hud hud-sm relative aspect-video overflow-hidden">
              <Image src={s.thumbnail} alt="" fill unoptimized className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <LiveBadge viewers={s.viewers} className="absolute left-2 top-2" />
              <span className="absolute bottom-2 left-2 right-2 flex items-center gap-2">
                <Avatar src={c?.avatar ?? null} name={c?.name ?? "S8UL"} size={30} live />
                <span className="truncate font-hud text-sm font-bold uppercase tracking-wide">{c?.name}</span>
              </span>
            </div>
            <p className="mt-2 line-clamp-1 text-sm text-mute group-hover:text-neon">{s.title}</p>
          </Link>
        );
      })}
    </div>
  );
}
