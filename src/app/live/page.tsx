import type { Metadata } from "next";
import { Suspense } from "react";
import { CREATORS, toLite } from "@/data/creators";
import { getCreatorsWithStats, getFeedsSafe, latestAcross } from "@/lib/youtube";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiveHub } from "@/components/live/LiveHub";

export const metadata: Metadata = {
  title: "Live",
  description: "Every S8UL creator who is live on YouTube right now, in one player. Watch up to four at once in Squad View.",
};

export default async function LivePage() {
  const [creators, feeds] = await Promise.all([getCreatorsWithStats(), getFeedsSafe()]);
  const latest = Object.fromEntries(creators.map((c) => [c.channelId, (feeds.byChannel[c.channelId] ?? []).find((v) => !v.isShort) ?? null]));
  const vods = latestAcross(feeds, { limit: 16, perChannel: 1 });
  const official = CREATORS.find((c) => c.tags.includes("official"))!;

  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
      <SectionHeading
        as="h1"
        code="01"
        kicker="Live hub"
        title="Who's on air"
        subtitle={`All ${creators.length} S8UL channels in one place. The list refreshes every two minutes; flip to Squad View to watch up to four streams at once.`}
      />
      <Suspense fallback={<div className="hud aspect-video animate-pulse" />}>
        <LiveHub creators={creators.map(toLite)} latest={latest} vods={vods} officialChannelId={official.channelId} />
      </Suspense>
    </section>
  );
}
