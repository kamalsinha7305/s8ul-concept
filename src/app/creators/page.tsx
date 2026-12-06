import type { Metadata } from "next";
import { toLite } from "@/data/creators";
import { getCreatorsWithStats, getFeedsSafe } from "@/lib/youtube";
import { formatCompact } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CreatorsBrowser } from "@/components/creators/CreatorsBrowser";

export const metadata: Metadata = {
  title: "Creators",
  description: "The full S8UL creator roster: MortaL, 8bit Thug, Goldy, Payal Gaming, Snax and more, with live status and latest uploads.",
};

export default async function CreatorsPage() {
  const [creators, feeds] = await Promise.all([getCreatorsWithStats(), getFeedsSafe()]);
  const total = creators.reduce((s, c) => s + (c.subscribers ?? 0), 0);
  const roster = creators.map((c) => ({
    ...toLite(c),
    banner: c.banner,
    realName: c.realName,
    lastUpload: feeds.byChannel[c.channelId]?.[0]?.publishedAt ?? null,
  }));

  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
      <SectionHeading
        as="h1"
        code="02"
        kicker="Select your player"
        title="The roster"
        subtitle={`${creators.length} channels, ${formatCompact(total)}+ combined subscribers. Founded by MortaL, 8bit Thug and 8bit Goldy.`}
      />
      <CreatorsBrowser creators={roster} />
    </section>
  );
}
