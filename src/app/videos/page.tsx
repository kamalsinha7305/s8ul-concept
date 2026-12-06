import type { Metadata } from "next";
import { CREATOR_BY_CHANNEL, toLite } from "@/data/creators";
import { getCreatorsWithStats, getFeedsSafe } from "@/lib/youtube";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideosBrowser } from "@/components/media/VideosBrowser";

export const metadata: Metadata = {
  title: "Videos",
  description: "Latest uploads from every S8UL creator, with real view counts. Filter by creator, videos or shorts.",
};

export default async function VideosPage() {
  const [creators, feeds] = await Promise.all([getCreatorsWithStats(), getFeedsSafe()]);
  const videos = Object.values(feeds.byChannel)
    .flatMap((list) => list.slice(0, 10))
    .map((v) => {
      const c = CREATOR_BY_CHANNEL.get(v.channelId);
      return { ...v, creator: c ? toLite(c) : undefined };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
      <SectionHeading
        as="h1"
        code="03"
        kicker="The vault"
        title="Videos"
        subtitle={
          feeds.ok
            ? `${videos.length} recent uploads from ${feeds.ok} channels, with real view counts. Click any video for theater mode.`
            : "We couldn't reach YouTube just now. The vault refills automatically on the next refresh."
        }
      />
      <VideosBrowser videos={videos} creators={creators.map(toLite)} />
    </section>
  );
}
