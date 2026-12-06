import Image from "next/image";
import Link from "next/link";
import { LOGO_URL, NAV, SOCIALS, STORE_URL } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-edge">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-neon to-transparent" aria-hidden />
      <div
        className="text-stroke pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[28vw] font-black uppercase leading-none tracking-tighter opacity-40"
        aria-hidden
      >
        S8UL
      </div>
      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src={LOGO_URL} alt="" width={44} height={59} />
            <span className="font-display text-4xl font-extrabold uppercase">
              S<span className="text-neon">8</span>UL
            </span>
          </div>
          <p className="mt-4 max-w-sm text-mute">India&apos;s home of gaming creators and champions. Same roots, new heights.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-ghost !px-3 !py-2 !text-[0.7rem]">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-2 font-hud text-sm uppercase tracking-wider md:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-text/80 hover:text-neon">
                  <span className="mr-2 text-[0.65rem] text-mute">{n.code}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-4">Armory</p>
          <a href={STORE_URL} target="_blank" rel="noreferrer" className="font-hud uppercase tracking-wider text-text/80 hover:text-neon">
            s8ul.club, official store ↗
          </a>
          <p className="label mb-3 mt-8">Secret</p>
          <p className="font-hud text-sm text-mute">↑ ↑ ↓ ↓ ← → ← → B A</p>
        </div>
      </div>
      <div className="relative border-t border-edge">
        <p className="mx-auto max-w-[1400px] px-4 py-5 text-xs leading-relaxed text-mute sm:px-6">
          <b className="text-text/90">Unofficial fan-made concept redesign.</b> Not affiliated with or endorsed by S8UL. Names, logos and
          content belong to their owners. Live data from YouTube, merch from s8ul.club, achievements from Wikipedia and the news reports
          linked in the Hall of Fame.
        </p>
      </div>
    </footer>
  );
}
