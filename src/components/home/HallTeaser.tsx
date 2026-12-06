import Link from "next/link";
import { Reveal } from "@/components/fx/Reveal";
import type { FameEntry } from "@/data/hall-of-fame";

/** "Five stars. Five titles.": the jersey stars as a row of trophies. */
export function HallTeaser({ stars, titleCount, awards }: { stars: FameEntry[]; titleCount: number; awards: number }) {
  return (
    <div className="hud hud-lg relative overflow-hidden p-6 md:p-12">
      <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-[radial-gradient(circle,rgb(255_196_77/0.2),transparent_65%)] blur-2xl" aria-hidden />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
        <div>
          <p className="label">
            <span className="text-gold">[05]</span> Hall of Fame
          </p>
          <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-7xl">
            Five stars.
            <br />
            <span className="text-gold">Five titles.</span>
          </h2>
          <p className="mt-4 max-w-md text-mute">
            The 2026 jersey wears its history above the crest. The full cabinet holds {titleCount} titles across every division, plus{" "}
            {awards} straight years as the Esports Awards Content Group of the Year.
          </p>
          <Link href="/hall-of-fame" className="btn btn-primary mt-6">
            Enter the Hall of Fame
          </Link>
        </div>
        <ol className="grid grid-cols-5 gap-2 md:gap-4">
          {stars.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} y={40} as="li">
              <div className="group flex flex-col items-center text-center">
                <span className="relative grid aspect-square w-full place-items-center">
                  <span className="absolute inset-0 rounded-full bg-gold/10 blur-xl transition group-hover:bg-gold/25" aria-hidden />
                  <svg viewBox="0 0 24 24" className="relative w-[70%] fill-gold drop-shadow-[0_0_14px_rgb(255_196_77/0.6)] transition-transform duration-500 group-hover:rotate-[72deg] group-hover:scale-110" aria-hidden>
                    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  </svg>
                </span>
                <span className="mt-2 font-display text-lg font-bold leading-none md:text-2xl">{s.year}</span>
                <span className="mt-1 font-hud text-[0.6rem] uppercase leading-tight tracking-wider text-mute md:text-[0.7rem]">
                  {s.event.replace(/ 2019| 2022| 2026|Season 1/g, "").trim()}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
