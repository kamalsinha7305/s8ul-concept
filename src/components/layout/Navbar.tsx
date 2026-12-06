"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { NAV, LOGO_URL, STORE_URL } from "@/data/site";
import { useGame } from "@/components/providers/GameProvider";
import { useLive } from "@/components/providers/LiveProvider";
import { cn } from "@/lib/format";

function XpMeter() {
  const { level, rank, progress, xp } = useGame();
  return (
    <div className="hidden items-center gap-2 xl:flex" title={`${xp} XP total. Explore the site to level up.`}>
      <span className="grid size-8 place-items-center bg-white/5 font-display text-sm font-bold text-neon [clip-path:polygon(25%_0,100%_0,100%_75%,75%_100%,0_100%,0_25%)]">
        {level}
      </span>
      <div className="w-24">
        <div className="flex justify-between font-hud text-[0.6rem] uppercase tracking-[0.18em] text-mute">
          <span>{rank}</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div className="mt-1 h-1 bg-white/10">
          <motion.div className="h-full bg-neon shadow-[0_0_8px_var(--color-neon)]" animate={{ width: `${progress * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
      </div>
    </div>
  );
}

function SoundToggle() {
  const { sound, toggleSound } = useGame();
  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={sound}
      aria-label={sound ? "Turn UI sounds off" : "Turn UI sounds on"}
      className="grid size-9 place-items-center text-mute transition-colors hover:text-neon"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none" />
        {sound ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="m16 9 5 6m0-6-5 6" />
        )}
      </svg>
    </button>
  );
}

/** Reads the pathname in a leaf, so the rest of the shell can prerender for routes with dynamic params. */
function ActiveDesktopLinks({ liveCount }: { liveCount: number }) {
  return <DesktopLinks pathname={usePathname()} liveCount={liveCount} />;
}

function DesktopLinks({ pathname, liveCount }: { pathname: string; liveCount: number }) {
  return (
    <ul className="ml-4 hidden items-center gap-1 lg:flex">
      {NAV.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href} className="relative">
            <Link
              href={item.href}
              className={cn(
                "relative flex items-center gap-1.5 px-3 py-2 font-hud text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                active ? "text-neon" : "text-text/80 hover:text-white",
              )}
            >
              <span className="text-[0.6rem] text-mute">{item.code}</span>
              {item.label}
              {item.href === "/live" && liveCount > 0 ? (
                <span className="ml-1 inline-flex items-center gap-1 bg-live px-1.5 text-[0.6rem] text-white">
                  <span className="size-1.5 animate-pulse rounded-full bg-white" />
                  {liveCount}
                </span>
              ) : null}
            </Link>
            {active ? (
              <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-neon shadow-[0_0_10px_var(--color-neon)]" />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { status } = useLive();
  const liveCount = status?.live.length ?? 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "border-b transition-colors duration-300",
          scrolled || open ? "border-edge bg-ink/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
        aria-label="Main"
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-4 sm:px-6">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="S8UL home">
            <Image src={LOGO_URL} alt="" width={30} height={40} className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
              S<span className="text-neon">8</span>UL
            </span>
          </Link>

          <Suspense fallback={<DesktopLinks pathname="" liveCount={liveCount} />}>
            <ActiveDesktopLinks liveCount={liveCount} />
          </Suspense>

          <div className="ml-auto flex items-center gap-3">
            <XpMeter />
            <SoundToggle />
            <a href={STORE_URL} target="_blank" rel="noreferrer" className="btn btn-primary hidden !px-4 !py-2 sm:inline-flex">
              Store ↗
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3.5 w-6">
                <span className={cn("absolute left-0 top-0 h-0.5 w-6 bg-white transition-transform", open && "translate-y-[6px] rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-0.5 w-4 bg-neon transition-all", open && "w-6 -translate-y-[6px] -rotate-45 bg-white")} />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-24 z-40 overflow-y-auto bg-ink/95 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
            data-lenis-prevent
          >
            <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
            <ul className="relative space-y-1 p-6">
              {NAV.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 font-display text-5xl font-extrabold uppercase tracking-tight hover:text-neon">
                    <span className="font-hud text-sm text-neon">{item.code}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-6">
                <a href={STORE_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Official store ↗
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
