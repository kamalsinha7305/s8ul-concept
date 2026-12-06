"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useIsClient } from "@/lib/use-is-client";
import { YouTubePlayer } from "./YouTubePlayer";
import { Avatar } from "@/components/ui/Avatar";
import { TimeAgo } from "@/components/ui/TimeAgo";
import { formatCompact } from "@/lib/format";
import type { CreatorLite, FeedVideo } from "@/lib/types";

export type VideoWithCreator = FeedVideo & { creator?: CreatorLite };

/** Theater-mode player in a HUD frame. Esc or the backdrop closes it. */
export function VideoModal({ video, onClose }: { video: VideoWithCreator | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isClient = useIsClient();

  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose]);

  if (!isClient) return null;
  return createPortal(
    <AnimatePresence>
      {video ? (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[75] grid place-items-center bg-ink/85 p-3 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
        >
          <motion.div
            className="hud hud-lg w-full max-w-5xl p-2 sm:p-3"
            initial={{ scale: 0.92, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <YouTubePlayer videoId={video.videoId} title={video.title} thumbnail={video.thumbnail} autoplay />
            <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
              <div className="flex min-w-0 items-center gap-3">
                {video.creator ? <Avatar src={video.creator.avatar} name={video.creator.name} size={40} /> : null}
                <div className="min-w-0">
                  <p className="truncate font-display text-xl font-bold uppercase">{video.title}</p>
                  <p className="text-sm text-mute">
                    {video.creator?.name ?? "S8UL"}
                    {video.views != null ? ` · ${formatCompact(video.views)} views` : ""} · <TimeAgo iso={video.publishedAt} />
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={video.url} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2.5">
                  YouTube ↗
                </a>
                <button ref={closeRef} type="button" onClick={onClose} className="btn btn-primary !py-2.5">
                  Close [Esc]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
