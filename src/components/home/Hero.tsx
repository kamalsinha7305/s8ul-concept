import Image from "next/image";
import Link from "next/link";
import { HERO_IMAGE_URL, LOGO_URL } from "@/data/site";
import { ParticleField } from "@/components/fx/ParticleField";
import { DecodeText } from "@/components/fx/DecodeText";
import { Glitch } from "@/components/ui/Glitch";
import { HeroLiveButton } from "./HeroLiveButton";

export function Hero({ creatorCount, divisionCount }: { creatorCount: number; divisionCount: number }) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-6rem)] items-center overflow-hidden">
      {/* Team photo: BMSD 2026 champions */}
      <Image
        src={HERO_IMAGE_URL}
        alt="iQOO SouL lifting the Battlegrounds Mobile India Showdown 2026 trophy"
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-[center_30%] opacity-30 grayscale-[35%]"
      />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgb(5_7_11/0.75)_55%,var(--color-ink)_85%)]" aria-hidden />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-ink/60 via-transparent to-ink" aria-hidden />
      <div className="grid-bg absolute inset-0 -z-10 opacity-70 [transform:perspective(600px)_rotateX(55deg)_translateY(35%)_scale(2)]" aria-hidden />
      <ParticleField className="-z-10" />

      {/* HUD readouts */}
      <div className="label pointer-events-none absolute left-4 top-6 hidden sm:left-6 md:block" aria-hidden>
        <span className="text-neon">●</span> sys.online <span className="mx-2 text-white/20">|</span> region: IN-MUM
      </div>
      <div className="label pointer-events-none absolute bottom-6 right-4 hidden text-right sm:right-6 md:block" aria-hidden>
        19.0760° N · 72.8777° E
        <br />
        S8UL Gaming House, Mumbai
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="label flex flex-wrap items-center gap-3">
            <span className="text-neon">[00]</span>
            <span className="h-px w-8 bg-neon/60" aria-hidden />
            Creators · Esports · Culture
          </p>
          <h1 className="mt-4 font-display font-black uppercase leading-[0.8] tracking-tighter">
            <Glitch text="S8UL" className="block text-[clamp(6rem,22vw,15rem)]" />
            <span className="mt-3 block text-[clamp(1.6rem,4.4vw,3.4rem)] leading-none text-neon">
              <DecodeText text="Same roots. New heights." delay={1200} />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-text/80">
            {creatorCount} creators, {divisionCount} esports divisions and a trophy cabinet that keeps growing. Watch who&apos;s live, back
            iQOO SouL, and wear the colours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <HeroLiveButton />
            <Link href="/merch" className="btn btn-ghost">
              Shop the 2026 jersey
            </Link>
          </div>
        </div>

        {/* Mascot with orbiting HUD rings */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] lg:block" aria-hidden>
          <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-neon/25" />
          <div className="absolute inset-8 animate-[spin_26s_linear_infinite_reverse] rounded-full border border-soul/30 [border-top-color:var(--color-neon)]" />
          <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,rgb(185_246_60/0.25),transparent_65%)] blur-2xl" />
          <div className="absolute inset-0 grid place-items-center animate-float">
            <Image src={LOGO_URL} alt="" width={300} height={402} priority className="w-[62%] drop-shadow-[0_0_40px_rgb(185_246_60/0.35)]" />
          </div>
        </div>
      </div>

      <div className="label pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2" aria-hidden>
        scroll
        <span className="relative block h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scan bg-neon" />
        </span>
      </div>
    </section>
  );
}
