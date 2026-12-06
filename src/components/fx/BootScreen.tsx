"use client";

import { useEffect } from "react";
import Image from "next/image";
import { LOGO_URL } from "@/data/site";

const LINES = [
  ["init creator_network", "31 channels"],
  ["sync trophy_cabinet", "online"],
  ["link armory", "s8ul.club"],
  ["calibrate crosshair", "ok"],
];

const skip = () => document.documentElement.setAttribute("data-booted", "");

/**
 * First-visit boot sequence. Pure CSS animation hides it after ~1.9s, so it never blocks the page
 * even before JavaScript loads. An inline script in <head> skips it on later visits in the session.
 * Click or press any key to skip.
 */
export function BootScreen() {
  useEffect(() => {
    window.addEventListener("keydown", skip, { once: true });
    const t = window.setTimeout(skip, 2200);
    return () => {
      window.removeEventListener("keydown", skip);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className="boot fixed inset-0 z-[95] grid place-items-center bg-ink" onClick={skip} aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative w-[min(88vw,420px)]">
        <div className="mx-auto mb-6 w-24 animate-float">
          <Image src={LOGO_URL} alt="" width={96} height={129} priority className="drop-shadow-[0_0_24px_rgb(185_246_60/0.45)]" />
        </div>
        <p className="label mb-3 text-center !text-neon">S8UL // HQ, system boot</p>
        <ul className="space-y-1.5 font-hud text-[0.78rem] text-mute">
          {LINES.map(([k, v], i) => (
            <li key={k} className="flex justify-between gap-4 opacity-0" style={{ animation: `boot-line 0.01s ${0.15 + i * 0.28}s forwards` }}>
              <span>&gt; {k}</span>
              <span className="text-neon">{v}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 h-1 w-full bg-white/10">
          <div className="boot-bar h-full w-full bg-neon shadow-[0_0_14px_var(--color-neon)]" />
        </div>
        <p className="label mt-3 text-center !text-[0.62rem]">
          Press any key to skip<span className="boot-caret">_</span>
        </p>
      </div>
    </div>
  );
}
