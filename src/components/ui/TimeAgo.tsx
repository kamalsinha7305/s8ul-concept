"use client";

import { useEffect, useState } from "react";
import { formatDate, timeAgo } from "@/lib/format";

/**
 * Shows a stable date on the server and "3h ago" style text after hydration (refreshes every minute).
 * Every use is a past event, so a timestamp slightly ahead of the browser clock reads "just now".
 */
export function TimeAgo({ iso, className }: { iso: string | null | undefined; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock only exists on the client
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(t);
    // Re-sync the clock whenever the timestamp changes, so a fresh "checked" time never reads as the future.
  }, [iso]);
  if (!iso) return null;
  return (
    <time dateTime={iso} className={className} suppressHydrationWarning>
      {now === null ? formatDate(iso) : timeAgo(iso, Math.max(now, new Date(iso).getTime() || now))}
    </time>
  );
}

/** Live countdown to a time ("in 2h 14m", then "starting soon"). */
export function Countdown({ iso, className }: { iso: string; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock only exists on the client
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  if (now === null) return <span className={className}>{formatDate(iso)}</span>;
  const diff = Math.max(0, new Date(iso).getTime() - now);
  if (diff === 0) return <span className={className}>Starting soon</span>;
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  const d = Math.floor(h / 24);
  return (
    <span className={`tabular-nums ${className ?? ""}`}>
      {d > 0 ? `${d}d ${h % 24}h ${m}m` : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`}
    </span>
  );
}
