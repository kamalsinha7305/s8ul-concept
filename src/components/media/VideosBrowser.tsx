"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "motion/react";
import { VideoCard } from "./VideoCard";
import { VideoModal, type VideoWithCreator } from "./VideoModal";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/format";
import type { CreatorLite } from "@/lib/types";

const PAGE = 24;

export function VideosBrowser({ videos, creators }: { videos: VideoWithCreator[]; creators: CreatorLite[] }) {
  const [channel, setChannel] = useState<string | null>(null);
  const [kind, setKind] = useState<"all" | "videos" | "shorts">("videos");
  const [sort, setSort] = useState<"latest" | "views">("latest");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [active, setActive] = useState<VideoWithCreator | null>(null);
  const close = useCallback(() => setActive(null), []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return videos
      .filter((v) => !channel || v.channelId === channel)
      .filter((v) => (kind === "all" ? true : kind === "shorts" ? v.isShort : !v.isShort))
      .filter((v) => !query || v.title.toLowerCase().includes(query))
      .sort((a, b) => (sort === "views" ? (b.views ?? 0) - (a.views ?? 0) : b.publishedAt.localeCompare(a.publishedAt)));
  }, [videos, channel, kind, sort, q]);

  const shown = filtered.slice(0, limit);
  const reset = () => setLimit(PAGE);

  return (
    <div>
      {/* Creator filter */}
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-lenis-prevent>
        <button
          type="button"
          onClick={() => {
            setChannel(null);
            reset();
          }}
          aria-pressed={channel === null}
          className={cn("flex shrink-0 items-center gap-2 border px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider", channel === null ? "border-neon bg-neon text-ink" : "border-edge text-mute hover:text-white")}
        >
          All creators
        </button>
        {creators.map((c) => (
          <button
            key={c.channelId}
            type="button"
            onClick={() => {
              setChannel((cur) => (cur === c.channelId ? null : c.channelId));
              reset();
            }}
            aria-pressed={channel === c.channelId}
            className={cn(
              "flex shrink-0 items-center gap-2 border py-1 pl-1 pr-3 font-hud text-xs font-bold uppercase tracking-wider transition-colors",
              channel === c.channelId ? "border-neon bg-neon/15 text-neon" : "border-edge text-mute hover:text-white",
            )}
          >
            <Avatar src={c.avatar} name={c.name} size={24} />
            {c.name}
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["videos", "shorts", "all"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setKind(k);
                reset();
              }}
              aria-pressed={kind === k}
              className={cn("btn !px-3.5 !py-2 !text-[0.7rem]", kind === k ? "btn-primary" : "btn-ghost")}
            >
              {k === "videos" ? "Videos" : k === "shorts" ? "Shorts" : "Everything"}
            </button>
          ))}
          <button type="button" onClick={() => setSort((s) => (s === "latest" ? "views" : "latest"))} className="btn btn-ghost !px-3.5 !py-2 !text-[0.7rem]">
            Sort: {sort === "latest" ? "Latest" : "Most viewed"}
          </button>
        </div>
        <label className="md:w-80">
          <span className="sr-only">Search videos</span>
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              reset();
            }}
            placeholder="Search titles…"
            className="w-full border border-edge bg-white/[0.03] px-4 py-2.5 font-hud text-sm uppercase tracking-wider placeholder:text-mute focus:border-neon focus:outline-none"
          />
        </label>
      </div>

      <p className="label mb-5">
        {filtered.length} result{filtered.length === 1 ? "" : "s"}
      </p>

      {shown.length === 0 ? (
        <div className="hud p-10 text-center text-mute">Nothing here yet. Try another filter.</div>
      ) : (
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((v, i) => (
            <motion.div
              key={v.videoId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % PAGE) * 0.025 }}
            >
              <VideoCard video={v} onPlay={setActive} />
            </motion.div>
          ))}
        </div>
      )}

      {filtered.length > limit ? (
        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-ghost">
            Load next wave · {Math.min(PAGE, filtered.length - limit)} more
          </button>
        </div>
      ) : null}

      <VideoModal video={active} onClose={close} />
    </div>
  );
}
