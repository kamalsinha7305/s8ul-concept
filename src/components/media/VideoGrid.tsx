"use client";

import { useCallback, useState } from "react";
import { VideoCard } from "./VideoCard";
import { VideoModal, type VideoWithCreator } from "./VideoModal";
import { RevealGroup, RevealItem } from "@/components/fx/Reveal";
import { cn } from "@/lib/format";

/** Grid of video cards that open in the theater-mode modal. */
export function VideoGrid({ videos, className, showCreator = true }: { videos: VideoWithCreator[]; className?: string; showCreator?: boolean }) {
  const [active, setActive] = useState<VideoWithCreator | null>(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <>
      <RevealGroup className={cn("grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}>
        {videos.map((v) => (
          <RevealItem key={v.videoId}>
            <VideoCard video={v} onPlay={setActive} showCreator={showCreator} />
          </RevealItem>
        ))}
      </RevealGroup>
      <VideoModal video={active} onClose={close} />
    </>
  );
}
