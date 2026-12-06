"use client";

import { MotionConfig } from "motion/react";
import { GameProvider } from "./GameProvider";
import { LiveProvider } from "./LiveProvider";
import { ConfettiLayer } from "@/components/fx/Confetti";
import { Crosshair } from "@/components/fx/Crosshair";
import { SmoothScroll } from "@/components/fx/SmoothScroll";

export function Providers({ children, names }: { children: React.ReactNode; names: Record<string, string> }) {
  return (
    // reducedMotion="user": with the OS "reduce motion" setting on, Motion skips transform/layout animations.
    <MotionConfig reducedMotion="user">
      <GameProvider>
        <LiveProvider names={names}>
          {children}
          <ConfettiLayer />
          <Crosshair />
          <SmoothScroll />
        </LiveProvider>
      </GameProvider>
    </MotionConfig>
  );
}
