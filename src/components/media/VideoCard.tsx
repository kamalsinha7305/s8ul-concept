"use client";

import Image from "next/image";
import { Avatar } from "@/components/ui/Avatar";
import { TimeAgo } from "@/components/ui/TimeAgo";
import { formatCompact } from "@/lib/format";
import type { VideoWithCreator } from "./VideoModal";

export function VideoCard({ video, onPlay, showCreator = true }: { video: VideoWithCreator; onPlay: (v: VideoWithCreator) => void; showCreator?: boolean }) {
  return (
    <button type="button" onClick={() => onPlay(video)} className="group block w-full text-left" data-cursor>
      <div className="hud hud-sm relative aspect-video overflow-hidden">
        <Image
          src={video.thumbnail}
          alt=""
          fill
          unoptimized
          loading="lazy"
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
        <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="grid size-14 place-items-center bg-neon text-ink [clip-path:polygon(25%_0,100%_0,100%_75%,75%_100%,0_100%,0_25%)]">
            <svg viewBox="0 0 24 24" className="ml-0.5 size-7" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        {video.isShort ? (
          <span className="absolute left-2 top-2 bg-flame px-1.5 py-0.5 font-hud text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink">Short</span>
        ) : null}
        {video.views != null ? (
          <span className="absolute bottom-2 right-2 bg-black/75 px-1.5 py-0.5 font-hud text-[0.68rem] text-white">{formatCompact(video.views)} views</span>
        ) : null}
      </div>
      <div className="mt-3 flex gap-3">
        {showCreator && video.creator ? <Avatar src={video.creator.avatar} name={video.creator.name} size={34} /> : null}
        <div className="min-w-0">
          <p className="line-clamp-2 font-medium leading-snug text-text transition-colors group-hover:text-neon">{video.title}</p>
          <p className="mt-1 text-xs text-mute">
            {showCreator && video.creator ? `${video.creator.name} · ` : ""}
            <TimeAgo iso={video.publishedAt} />
          </p>
        </div>
      </div>
    </button>
  );
}
