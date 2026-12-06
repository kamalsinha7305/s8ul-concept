import type { Metadata } from "next";
import { ESPORTS_AWARDS_WINS, FAME, FAME_YEARS, JERSEY_STARS, TITLE_COUNT } from "@/data/hall-of-fame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/fx/StatCounter";
import { FameTimeline } from "@/components/fame/FameTimeline";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description: "Every S8UL title, award and milestone since 2018, from PMIS 2019 to BGIS and BMSD 2026, with sources.",
};

export default function HallOfFamePage() {
  const span = FAME_YEARS.at(-1)! - FAME_YEARS[0];
  const cabinet = [
    { value: TITLE_COUNT, label: "Titles", tone: "text-gold" },
    { value: ESPORTS_AWARDS_WINS, label: "Esports Awards wins", tone: "text-soul" },
    { value: JERSEY_STARS.length, label: "Stars on the jersey", tone: "text-gold" },
    { value: span, label: "Years of history", tone: "text-neon" },
  ];

  return (
    <>
      <section className="relative mx-auto max-w-[1400px] overflow-x-clip px-4 pt-10 sm:px-6">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(255_196_77/0.16),transparent_65%)] blur-2xl" aria-hidden />
        <SectionHeading
          as="h1"
          code="05"
          kicker="Trophy cabinet"
          title="Hall of Fame"
          subtitle="From Team SouL's first PUBG Mobile titles to the 2026 double. Every entry links to its source."
        />
        <dl className="grid grid-cols-2 gap-px border border-edge bg-edge md:grid-cols-4">
          {cabinet.map((c) => (
            <div key={c.label} className="bg-ink p-6">
              <dt className="label">{c.label}</dt>
              <dd className={`mt-2 font-display text-6xl font-black ${c.tone}`}>
                <StatCounter value={c.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto mt-20 max-w-[1200px] overflow-x-clip px-4 sm:px-6">
        <FameTimeline entries={FAME} />
      </section>
    </>
  );
}
