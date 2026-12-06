import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CREATORS, CREATOR_BY_SLUG, toLite, youtubeUrl } from "@/data/creators";
import { getCreatorsWithStats, getFeedsSafe } from "@/lib/youtube";
import { formatCompact } from "@/lib/format";
import { Avatar } from "@/components/ui/Avatar";
import { Glitch } from "@/components/ui/Glitch";
import { VideoGrid } from "@/components/media/VideoGrid";
import { CreatorStage } from "@/components/creators/CreatorStage";
import { Reveal } from "@/components/fx/Reveal";

export function generateStaticParams() {
  return CREATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/creators/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = CREATOR_BY_SLUG.get(slug);
  if (!c) return { title: "Creator not found" };
  return { title: c.name, description: `${c.name} (@${c.handle}): live status, latest uploads and stats. Part of the S8UL creator roster.` };
}

export default function CreatorPage({ params }: PageProps<"/creators/[slug]">) {
  // The slug is read inside Suspense so the page shell (skeleton) is shared across creators
  // and navigations from the roster paint instantly.
  return (
    <Suspense fallback={<CreatorSkeleton />}>
      <CreatorProfile params={params} />
    </Suspense>
  );
}

function CreatorSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading creator">
      <section className="relative isolate overflow-hidden border-b border-edge">
        <div className="grid-bg absolute inset-0 -z-10 opacity-40" aria-hidden />
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 pb-10 pt-16 sm:px-6 md:flex-row md:items-end">
          <span className="size-[132px] shrink-0 animate-pulse rounded-full bg-white/10" />
          <div className="min-w-0 flex-1">
            <Link href="/creators" className="label hover:text-neon">
              ← Roster
            </Link>
            <div className="mt-4 h-16 w-2/3 max-w-md animate-pulse bg-white/10 md:h-24" />
            <div className="mt-3 h-4 w-40 animate-pulse bg-white/5" />
          </div>
          <div className="grid h-[92px] grid-cols-3 gap-px border border-edge bg-edge md:min-w-[380px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="animate-pulse bg-ink/80" />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto mt-10 grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="hud hud-lg grid aspect-video place-items-center p-2">
          <span className="font-hud text-xs uppercase tracking-[0.3em] text-mute">
            Loading player card<span className="boot-caret">_</span>
          </span>
        </div>
        <div className="space-y-4">
          <div className="h-12 animate-pulse bg-white/10" />
          <div className="h-12 animate-pulse bg-white/5" />
        </div>
      </section>
    </div>
  );
}

async function CreatorProfile({ params }: Pick<PageProps<"/creators/[slug]">, "params">) {
  const { slug } = await params;
  const base = CREATOR_BY_SLUG.get(slug);
  if (!base) notFound();

  const [creators, feeds] = await Promise.all([getCreatorsWithStats(), getFeedsSafe()]);
  const ranked = [...creators].sort((a, b) => (b.subscribers ?? 0) - (a.subscribers ?? 0));
  const creator = creators.find((c) => c.slug === slug) ?? base;
  const rank = ranked.findIndex((c) => c.slug === slug) + 1;
  const feed = feeds.byChannel[creator.channelId] ?? [];
  const longForm = feed.filter((v) => !v.isShort);
  const shorts = feed.filter((v) => v.isShort);
  const lite = toLite(creator);
  const others = ranked.filter((c) => c.slug !== slug).slice(0, 6);

  return (
    <>
      {/* Banner */}
      <section className="relative isolate overflow-hidden border-b border-edge">
        {creator.banner ? (
          <Image src={creator.banner} alt="" fill unoptimized priority referrerPolicy="no-referrer" className="-z-20 object-cover opacity-40" />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/70 to-ink" aria-hidden />
        <div className="grid-bg absolute inset-0 -z-10 opacity-40" aria-hidden />
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 pb-10 pt-16 sm:px-6 md:flex-row md:items-end">
          <Avatar src={creator.avatar} name={creator.name} size={132} priority />
          <div className="min-w-0 flex-1">
            <Link href="/creators" className="label hover:text-neon">
              ← Roster
            </Link>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {creator.tags.includes("official") ? <span className="bg-neon px-2 py-0.5 font-hud text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink">Official channel</span> : null}
              {creator.tags.includes("founder") ? <span className="bg-gold px-2 py-0.5 font-hud text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink">Co-founder</span> : null}
            </div>
            <Glitch as="h1" text={creator.name} className="mt-2 font-display text-6xl font-black uppercase leading-[0.85] md:text-8xl" />
            <p className="mt-2 font-hud text-sm text-mute">
              @{creator.handle}
              {creator.realName ? ` · ${creator.realName}` : ""}
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-px border border-edge bg-edge text-center md:min-w-[380px]">
            {[
              { k: "Subscribers", v: formatCompact(creator.subscribers) },
              { k: "Videos", v: formatCompact(creator.videos) },
              { k: "Network rank", v: `#${rank}` },
            ].map((s) => (
              <div key={s.k} className="bg-ink/80 px-3 py-4">
                <dt className="label !text-[0.58rem]">{s.k}</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-neon">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <CreatorStage channelId={creator.channelId} latest={longForm[0] ?? feed[0] ?? null} name={creator.name} />
        <aside className="space-y-4">
          <a href={youtubeUrl(creator)} target="_blank" rel="noreferrer" className="btn btn-primary w-full justify-center">
            Subscribe on YouTube ↗
          </a>
          <a href={`${youtubeUrl(creator)}/streams`} target="_blank" rel="noreferrer" className="btn btn-ghost w-full justify-center">
            Past streams ↗
          </a>
          <div className="hud hud-sm p-4 text-sm text-mute">
            Part of the S8UL creator network. The live player switches to {creator.name}&apos;s stream automatically when they go live.
          </div>
        </aside>
      </section>

      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:px-6">
        <p className="label mb-6">Recent uploads · {longForm.length}</p>
        {longForm.length ? (
          <VideoGrid videos={longForm.slice(0, 12).map((v) => ({ ...v, creator: lite }))} showCreator={false} />
        ) : (
          <p className="text-mute">No recent uploads found.</p>
        )}
        {shorts.length ? (
          <>
            <p className="label mb-6 mt-14">Shorts · {shorts.length}</p>
            <VideoGrid videos={shorts.slice(0, 8).map((v) => ({ ...v, creator: lite }))} showCreator={false} />
          </>
        ) : null}
      </section>

      <section className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6">
        <p className="label mb-6">More from the roster</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 0.05}>
              <Link href={`/creators/${o.slug}`} className="hud hud-sm group flex flex-col items-center gap-2 p-4 text-center">
                <Avatar src={o.avatar} name={o.name} size={56} />
                <span className="font-hud text-xs font-bold uppercase tracking-wide group-hover:text-neon">{o.name}</span>
                <span className="text-xs text-mute">{formatCompact(o.subscribers)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
