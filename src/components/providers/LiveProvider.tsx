"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { LiveStatus, LiveStream } from "@/lib/types";
import { useGame } from "./GameProvider";

const POLL_MS = 120_000;

interface LiveContextValue {
  status: LiveStatus | null;
  loading: boolean;
  error: boolean;
  liveByChannel: Map<string, LiveStream>;
  refresh: () => void;
}

const LiveContext = createContext<LiveContextValue | null>(null);

export function useLive() {
  const ctx = useContext(LiveContext);
  if (!ctx) throw new Error("useLive must be used inside <LiveProvider>");
  return ctx;
}

/**
 * Polls /api/live every two minutes (and when the tab comes back into view).
 * `names` maps channelId → creator name so "X just went live" toasts can be shown.
 */
export function LiveProvider({ children, names }: { children: React.ReactNode; names: Record<string, string> }) {
  const [status, setStatus] = useState<LiveStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const lastFetch = useRef(0);
  const seen = useRef<Set<string> | null>(null);
  const { notify, sfx } = useGame();

  const load = useCallback(async () => {
    lastFetch.current = Date.now();
    try {
      const res = await fetch("/api/live");
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as LiveStatus;
      // Toast for streams that started since the last poll (not on the first load).
      if (seen.current) {
        for (const s of data.live) {
          if (!seen.current.has(s.videoId)) {
            notify({ kind: "live", title: `${names[s.channelId] ?? "A creator"} is live`, body: s.title, icon: "●", href: "/live" });
            sfx("live");
          }
        }
      }
      seen.current = new Set(data.live.map((s) => s.videoId));
      setStatus(data);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [names, notify, sfx]);

  useEffect(() => {
    // Initial fetch on mount; state updates happen after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - lastFetch.current > 60_000) void load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  const value = useMemo<LiveContextValue>(
    () => ({
      status,
      loading,
      error,
      liveByChannel: new Map((status?.live ?? []).map((s) => [s.channelId, s])),
      refresh: () => void load(),
    }),
    [status, loading, error, load],
  );

  return <LiveContext.Provider value={value}>{children}</LiveContext.Provider>;
}
