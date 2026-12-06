"use client";

import Link from "next/link";
import { useLive } from "@/components/providers/LiveProvider";

export function HeroLiveButton() {
  const { status } = useLive();
  const n = status?.live.length ?? 0;
  return (
    <Link href="/live" className="btn btn-primary">
      {n > 0 ? <span className="live-dot !bg-ink" aria-hidden /> : null}
      {n > 0 ? `Watch live · ${n} on air` : "Enter live hub"}
    </Link>
  );
}
