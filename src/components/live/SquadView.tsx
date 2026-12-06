"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { embedUrl } from "@/components/media/YouTubePlayer";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/format";
import type { CreatorLite } from "@/lib/types";

export interface SquadSlot {
  videoId: string;
  channelId: string;
  title: string;
  live: boolean;
}

function command(iframe: HTMLIFrameElement | null | undefined, func: "mute" | "unMute" | "playVideo") {
  iframe?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
}

/**
 * Up to four streams side by side. Every tile starts muted; one click moves the audio to that tile
 * (via the YouTube iframe API's postMessage commands).
 */
export function SquadView({
  slots,
  audio,
  onAudio,
  onRemove,
  creators,
}: {
  slots: SquadSlot[];
  audio: string | null;
  onAudio: (videoId: string) => void;
  onRemove: (videoId: string) => void;
  creators: Map<string, CreatorLite>;
}) {
  const frames = useRef(new Map<string, HTMLIFrameElement>());

  // Route audio to the focused tile whenever focus or the line-up changes.
  useEffect(() => {
    for (const [id, frame] of frames.current) command(frame, id === audio ? "unMute" : "mute");
  }, [audio, slots]);

  const cols = slots.length <= 1 ? "grid-cols-1" : "md:grid-cols-2";

  if (slots.length === 0) {
    return (
      <div className="hud grid aspect-video place-items-center self-start p-8 text-center">
        <div>
          <p className="font-display text-4xl font-extrabold uppercase">Squad slots empty</p>
          <p className="mt-2 text-mute">Add up to four streams from the list to watch them side by side.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div layout className={cn("grid content-start gap-3 self-start", cols)}>
      <AnimatePresence mode="popLayout">
        {slots.map((s) => {
          const c = creators.get(s.channelId);
          const focused = audio === s.videoId;
          return (
            <motion.div
              key={s.videoId}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className={cn("relative bg-black ring-1 transition-shadow", focused ? "ring-neon shadow-[0_0_30px_rgb(185_246_60/0.35)]" : "ring-white/10")}
            >
              <div className="relative aspect-video">
                <iframe
                  ref={(el) => {
                    if (el) frames.current.set(s.videoId, el);
                    else frames.current.delete(s.videoId);
                  }}
                  src={embedUrl(s.videoId, { autoplay: true, muted: true, jsapi: true })}
                  title={s.title}
                  className="absolute inset-0 size-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  onLoad={(e) => {
                    const el = e.currentTarget;
                    // The player needs a moment after load before it accepts commands.
                    window.setTimeout(() => command(el, focused ? "unMute" : "mute"), 800);
                  }}
                />
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 bg-panel px-3 py-2">
                <Avatar src={c?.avatar ?? null} name={c?.name ?? "S8UL"} size={26} live={s.live} />
                <span className="min-w-0 flex-1 truncate font-hud text-xs font-bold uppercase tracking-wider">{c?.name ?? "S8UL"}</span>
                <button
                  type="button"
                  onClick={() => onAudio(s.videoId)}
                  aria-pressed={focused}
                  className={cn(
                    "px-2 py-1 font-hud text-[0.65rem] font-bold uppercase tracking-[0.15em] transition-colors",
                    focused ? "bg-neon text-ink" : "bg-white/5 text-mute hover:text-white",
                  )}
                >
                  {focused ? "🔊 Audio on" : "🔈 Audio"}
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(s.videoId)}
                  aria-label={`Remove ${c?.name ?? "stream"} from squad`}
                  className="px-2 py-1 font-hud text-xs text-mute hover:text-live"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}
