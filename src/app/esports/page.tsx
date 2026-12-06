import type { Metadata } from "next";
import Link from "next/link";
import { DIVISIONS, ESPORTS_SOURCE } from "@/data/esports";
import { FAME } from "@/data/hall-of-fame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EsportsBrowser } from "@/components/esports/EsportsBrowser";
import { RevealGroup, RevealItem } from "@/components/fx/Reveal";

export const metadata: Metadata = {
  title: "Esports",
  description: "Every S8UL esports division: iQOO SouL (BGMI), Pokémon UNITE, Honor of Kings, VALORANT, Apex Legends and more.",
};

export default function EsportsPage() {
  const recent = FAME.filter((f) => f.kind === "title" && f.year >= 2025).reverse();
  const ewc = DIVISIONS.filter((d) => d.badges?.includes("EWC 2026"));

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
        <SectionHeading
          as="h1"
          code="04"
          kicker="Competitive"
          title="Esports"
          subtitle={`${DIVISIONS.length} divisions across mobile, PC, console and chess, led by iQOO SouL in BGMI.`}
        />

        {/* EWC banner */}
        <div className="hud hud-lg relative overflow-hidden p-6 md:p-10 [--hud-border:linear-gradient(120deg,#ffc44d,rgb(255_255_255/0.08)_40%,#2f7bff)]">
          <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
          <div className="relative grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
            <div>
              <p className="label !text-gold">Esports World Cup · Club Partner Program</p>
              <h2 className="mt-2 font-display text-4xl font-black uppercase leading-[0.9] md:text-6xl">
                On the world stage <span className="text-gold">in 2026</span>
              </h2>
              <p className="mt-3 max-w-lg text-mute">
                Selected for the Esports World Cup Foundation&apos;s Club Partner Program on 30 April 2026, with rosters across{" "}
                {ewc.length} titles.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {ewc.map((d) => (
                <li key={d.id} className="border border-gold/30 bg-gold/5 px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider">
                  {d.game}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recent titles as scoreboard cards */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:px-6">
        <div className="mb-5 flex items-end justify-between">
          <p className="label">Recent titles</p>
          <Link href="/hall-of-fame" className="font-hud text-xs uppercase tracking-[0.16em] text-mute hover:text-neon">
            Full Hall of Fame →
          </Link>
        </div>
        <RevealGroup className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {recent.map((f) => (
            <RevealItem key={f.id} className="w-[270px] shrink-0 snap-start">
              <a href={f.source} target="_blank" rel="noreferrer" className="hud hud-sm shine block h-full p-4 hover:[--hud-border:linear-gradient(140deg,#ffc44d,rgb(255_255_255/0.1))]">
                <div className="flex items-center justify-between font-hud text-[0.62rem] uppercase tracking-[0.18em]">
                  <span className="text-gold">🏆 1st place</span>
                  <span className="text-mute">{f.year}</span>
                </div>
                <p className="mt-3 font-display text-xl font-bold uppercase leading-tight">{f.event}</p>
                <div className="mt-3 flex items-center justify-between border-t border-edge pt-3 font-hud text-xs">
                  <span className="font-bold text-neon">{f.team ?? "S8UL"}</span>
                  <span className="text-mute">{f.game}</span>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:px-6">
        <p className="label mb-5">Divisions</p>
        <EsportsBrowser />
        <p className="mt-8 font-hud text-xs uppercase tracking-[0.14em] text-mute">
          Rosters from{" "}
          <a href={ESPORTS_SOURCE} target="_blank" rel="noreferrer" className="underline decoration-dotted hover:text-neon">
            Wikipedia
          </a>
          . Rosters change often, so each card shows its date.
        </p>
      </section>
    </>
  );
}
