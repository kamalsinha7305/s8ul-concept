import Image from "next/image";
import Link from "next/link";
import { CREATOR_BY_CHANNEL, toLite } from "@/data/creators";
import { DIVISIONS } from "@/data/esports";
import { ESPORTS_AWARDS_WINS, JERSEY_STARS, TITLE_COUNT } from "@/data/hall-of-fame";
import { getCreatorsWithStats, getFeedsSafe, latestAcross } from "@/lib/youtube";
import { getShop } from "@/lib/shop";
import { formatINR } from "@/lib/format";
import { Hero } from "@/components/home/Hero";
import { LiveNowStrip } from "@/components/home/LiveNowStrip";
import { StatsBand } from "@/components/home/StatsBand";
import { GameMarquee } from "@/components/home/GameMarquee";
import { HallTeaser } from "@/components/home/HallTeaser";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoGrid } from "@/components/media/VideoGrid";
import { Reveal } from "@/components/fx/Reveal";
import { TiltCard } from "@/components/fx/TiltCard";

export default async function Home() {
  const [creators, feeds, shop] = await Promise.all([getCreatorsWithStats(), getFeedsSafe(), getShop()]);
  const totalSubs = creators.reduce((sum, c) => sum + (c.subscribers ?? 0), 0);
  const latest = latestAcross(feeds, { limit: 8, perChannel: 1 }).map((v) => {
    const c = CREATOR_BY_CHANNEL.get(v.channelId);
    return { ...v, creator: c ? toLite(c) : undefined };
  });
  const jersey = shop.products.find((p) => /jersey/i.test(p.title)) ?? shop.products[0];
  const lite = creators.map(toLite);

  return (
    <>
      <Hero creatorCount={creators.length} divisionCount={DIVISIONS.length} />

      <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
        <SectionHeading
          code="01"
          kicker="On air"
          title="Live now"
          action={
            <Link href="/live" className="btn btn-ghost">
              Open live hub
            </Link>
          }
        />
        <LiveNowStrip creators={lite} />
      </section>

      <section className="mx-auto mt-24 max-w-[1400px] px-4 sm:px-6">
        <StatsBand
          stats={[
            { value: totalSubs, format: "compact", suffix: "+", label: "Combined subscribers", note: "Across all S8UL creator channels" },
            { value: creators.length, label: "Creators" },
            { value: DIVISIONS.length, label: "Esports divisions" },
            { value: TITLE_COUNT, label: "Titles in the cabinet" },
            { value: ESPORTS_AWARDS_WINS, suffix: "×", label: "Content Group of the Year" },
          ]}
        />
      </section>

      <section className="mx-auto mt-28 max-w-[1400px] px-4 sm:px-6">
        <SectionHeading
          code="03"
          kicker="Fresh drops"
          title="Latest uploads"
          subtitle="The newest videos from across the network."
          action={
            <Link href="/videos" className="btn btn-ghost">
              Open the vault
            </Link>
          }
        />
        {latest.length ? (
          <VideoGrid videos={latest} />
        ) : (
          <p className="hud p-8 text-mute">Couldn&apos;t reach YouTube just now. The vault will refill on the next refresh.</p>
        )}
      </section>

      {/* The band is rotated and wider than the screen; clip it sideways so the page never scrolls horizontally. */}
      <section className="mt-32 overflow-x-clip py-4">
        <GameMarquee games={DIVISIONS.map((d) => d.game)} />
      </section>

      {jersey ? (
        <section className="mx-auto mt-32 max-w-[1400px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <TiltCard className="hud hud-lg [--hud-fill:radial-gradient(circle_at_50%_30%,#16202d,#0a0e14_70%)]">
                <div className="relative aspect-square">
                  <Image
                    src={jersey.images[0]?.src ?? ""}
                    alt={jersey.images[0]?.alt ?? jersey.title}
                    fill
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="object-contain p-10 drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]"
                  />
                  <span className="label absolute left-4 top-4">Official kit · 2026</span>
                </div>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="label">
                <span className="text-neon">[06]</span> The armory
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-7xl">{jersey.title}</h2>
              <p className="mt-3 font-hud text-xl uppercase tracking-[0.12em] text-soul">{jersey.subtitle}</p>
              <p className="mt-5 max-w-lg text-mute">{jersey.description[0]}</p>
              <p className="mt-6 font-display text-4xl font-bold text-neon">
                {jersey.minPrice === jersey.maxPrice ? formatINR(jersey.minPrice) : `From ${formatINR(jersey.minPrice)}`}
              </p>
              <p className="mt-1 text-sm text-mute">
                Sizes {jersey.variants[0]?.size}–{jersey.variants.at(-1)?.size} · {shop.source === "live" ? "Live price from s8ul.club" : "Price from s8ul.club"}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/merch" className="btn btn-primary">
                  Choose your size
                </Link>
                <a href={jersey.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  View on s8ul.club ↗
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="mx-auto mt-32 max-w-[1400px] px-4 sm:px-6">
        <Reveal>
          <HallTeaser stars={JERSEY_STARS} titleCount={TITLE_COUNT} awards={ESPORTS_AWARDS_WINS} />
        </Reveal>
      </section>

      <section className="mx-auto mt-32 max-w-[1400px] px-4 sm:px-6">
        <Reveal className="relative overflow-hidden border border-neon/30 bg-neon/[0.04] p-8 text-center md:p-16">
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
          <p className="label relative">Player two, ready?</p>
          <h2 className="relative mt-3 font-display text-5xl font-black uppercase leading-[0.9] md:text-8xl">
            Join the <span className="text-neon">squad</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-mute">
            Follow the creators, back the teams and turn on the sound for the full experience. And try the Konami code.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://www.youtube.com/@S8ULGG" target="_blank" rel="noreferrer" className="btn btn-primary">
              Subscribe on YouTube ↗
            </a>
            <Link href="/creators" className="btn btn-ghost">
              Meet the creators
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
