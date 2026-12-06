import { cacheLife } from "next/cache";
import { CREATORS } from "@/data/creators";
import { decodeEntities } from "./format";
import type { Creator, FeedVideo, LiveStatus, LiveStream, UpcomingStream } from "./types";

/**
 * YouTube data for the S8UL creator network.
 *
 * - Uploads come from each channel's public RSS feed (free, no key).
 * - Live status uses the YouTube Data API when YOUTUBE_API_KEY is set:
 *   RSS gives the latest video IDs, then one videos.list call per 50 IDs (1 quota unit each)
 *   says which ones are live or scheduled. About 4 units per refresh.
 * - Without a key it falls back to reading each channel's public /live page.
 */

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const PAGE_HEADERS = { "user-agent": UA, "accept-language": "en-US,en;q=0.9", cookie: "CONSENT=YES+1; SOCS=CAI" };
const API = "https://www.googleapis.com/youtube/v3";

function apiKey(): string | undefined {
  const k = process.env.YOUTUBE_API_KEY?.trim();
  return k ? k : undefined;
}

/** Runs async work over items with a concurrency cap. */
async function pool<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<PromiseSettledResult<R>[]> {
  const results: PromiseSettledResult<R>[] = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      try {
        results[i] = { status: "fulfilled", value: await fn(items[i]) };
      } catch (reason) {
        results[i] = { status: "rejected", reason };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

/* ───────────────────────── RSS uploads ───────────────────────── */

async function fetchFeed(channelId: string): Promise<FeedVideo[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
    headers: { "user-agent": UA },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`feed ${channelId} responded ${res.status}`);
  const xml = await res.text();
  return xml
    .split("<entry>")
    .slice(1)
    .map((e) => {
      const videoId = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? "";
      const link = e.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? "";
      const views = e.match(/<media:statistics views="(\d+)"/)?.[1];
      return {
        videoId,
        channelId,
        title: decodeEntities(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
        publishedAt: e.match(/<published>([^<]+)<\/published>/)?.[1] ?? "",
        views: views ? Number(views) : null,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        isShort: link.includes("/shorts/"),
        url: link || `https://www.youtube.com/watch?v=${videoId}`,
      };
    })
    .filter((v) => v.videoId);
}

export interface FeedsResult {
  byChannel: Record<string, FeedVideo[]>;
  ok: number;
  failed: number;
  fetchedAt: string;
}

/** Latest uploads for every creator (about 15 per channel). Cached for 15 minutes. */
export async function getFeeds(): Promise<FeedsResult> {
  "use cache";
  cacheLife("feed");
  const results = await pool(CREATORS, 10, (c) => fetchFeed(c.channelId));
  const byChannel: Record<string, FeedVideo[]> = {};
  let ok = 0;
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      byChannel[CREATORS[i].channelId] = r.value;
      ok++;
    }
  });
  if (ok === 0) throw new Error("No YouTube feeds could be fetched");
  return { byChannel, ok, failed: CREATORS.length - ok, fetchedAt: new Date().toISOString() };
}

/** Never throws: an empty result means the section shows its friendly empty state. */
export async function getFeedsSafe(): Promise<FeedsResult> {
  try {
    return await getFeeds();
  } catch (err) {
    console.warn("[youtube] feeds unavailable:", (err as Error).message);
    return { byChannel: {}, ok: 0, failed: CREATORS.length, fetchedAt: "" };
  }
}

export function latestAcross(feeds: FeedsResult, opts: { limit: number; includeShorts?: boolean; perChannel?: number }) {
  const all: FeedVideo[] = [];
  for (const list of Object.values(feeds.byChannel)) {
    all.push(...list.filter((v) => opts.includeShorts || !v.isShort).slice(0, opts.perChannel ?? 99));
  }
  return all.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, opts.limit);
}

/* ───────────────────────── Channel stats ───────────────────────── */

export interface ChannelStats {
  subscribers: number | null;
  views: number | null;
  videos: number | null;
  avatar: string | null;
}

/** Subscriber counts. Live from the API when a key is set (1 unit), otherwise the saved snapshot. */
export async function getChannelStats(): Promise<{ stats: Record<string, ChannelStats>; source: "api" | "snapshot" }> {
  "use cache";
  cacheLife("hours");
  const snapshot: Record<string, ChannelStats> = Object.fromEntries(
    CREATORS.map((c) => [c.channelId, { subscribers: c.subscribers, views: null, videos: c.videos, avatar: c.avatar }]),
  );
  const key = apiKey();
  if (!key) return { stats: snapshot, source: "snapshot" };
  try {
    const ids = CREATORS.map((c) => c.channelId).join(",");
    const res = await fetch(`${API}/channels?part=statistics,snippet&maxResults=50&id=${ids}&key=${key}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`channels.list responded ${res.status}`);
    const json = (await res.json()) as {
      items?: {
        id: string;
        statistics?: { subscriberCount?: string; viewCount?: string; videoCount?: string; hiddenSubscriberCount?: boolean };
        snippet?: { thumbnails?: { high?: { url: string }; medium?: { url: string } } };
      }[];
    };
    const stats = { ...snapshot };
    for (const item of json.items ?? []) {
      stats[item.id] = {
        subscribers: item.statistics?.hiddenSubscriberCount ? null : Number(item.statistics?.subscriberCount ?? 0),
        views: Number(item.statistics?.viewCount ?? 0),
        videos: Number(item.statistics?.videoCount ?? 0),
        avatar: item.snippet?.thumbnails?.high?.url ?? item.snippet?.thumbnails?.medium?.url ?? snapshot[item.id]?.avatar ?? null,
      };
    }
    return { stats, source: "api" };
  } catch (err) {
    console.warn("[youtube] channel stats fell back to snapshot:", (err as Error).message);
    return { stats: snapshot, source: "snapshot" };
  }
}

/** Creators with the freshest subscriber counts we have, biggest first (official channel pinned on top). */
export async function getCreatorsWithStats(): Promise<Creator[]> {
  const { stats } = await getChannelStats();
  return CREATORS.map((c) => ({
    ...c,
    subscribers: stats[c.channelId]?.subscribers ?? c.subscribers,
    avatar: stats[c.channelId]?.avatar ?? c.avatar,
  })).sort((a, b) => {
    if (a.tags.includes("official") !== b.tags.includes("official")) return a.tags.includes("official") ? -1 : 1;
    return (b.subscribers ?? 0) - (a.subscribers ?? 0);
  });
}

/* ───────────────────────── Live status ───────────────────────── */

const UPCOMING_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

async function liveViaApi(key: string): Promise<LiveStatus> {
  // 1. Latest long-form uploads per channel (live streams and scheduled streams appear here).
  const feeds = await pool(CREATORS, 10, (c) => fetchFeed(c.channelId));
  const ids = feeds.flatMap((r) => (r.status === "fulfilled" ? r.value.filter((v) => !v.isShort).slice(0, 5) : [])).map((v) => v.videoId);
  const unique = [...new Set(ids)];
  if (unique.length === 0) throw new Error("no candidate videos from RSS");

  // 2. One videos.list call per 50 IDs.
  const batches: string[][] = [];
  for (let i = 0; i < unique.length; i += 50) batches.push(unique.slice(i, i + 50));
  const items = (
    await Promise.all(
      batches.map(async (batch) => {
        const res = await fetch(`${API}/videos?part=snippet,liveStreamingDetails&maxResults=50&id=${batch.join(",")}&key=${key}`, {
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error(`videos.list responded ${res.status}`);
        const json = (await res.json()) as {
          items?: {
            id: string;
            snippet: { channelId: string; title: string; liveBroadcastContent: "live" | "upcoming" | "none" };
            liveStreamingDetails?: { concurrentViewers?: string; actualStartTime?: string; scheduledStartTime?: string };
          }[];
        };
        return json.items ?? [];
      }),
    )
  ).flat();

  const now = Date.now();
  const live: LiveStream[] = [];
  const upcoming: UpcomingStream[] = [];
  for (const it of items) {
    const d = it.liveStreamingDetails;
    if (it.snippet.liveBroadcastContent === "live") {
      live.push({
        videoId: it.id,
        channelId: it.snippet.channelId,
        title: it.snippet.title,
        viewers: d?.concurrentViewers ? Number(d.concurrentViewers) : null,
        startedAt: d?.actualStartTime ?? null,
        thumbnail: `https://i.ytimg.com/vi/${it.id}/hqdefault_live.jpg`,
      });
    } else if (it.snippet.liveBroadcastContent === "upcoming" && d?.scheduledStartTime) {
      const t = new Date(d.scheduledStartTime).getTime();
      // Skip stale "upcoming" streams that never started, and ones far in the future.
      if (t > now - 2 * 60 * 60 * 1000 && t < now + UPCOMING_WINDOW_MS) {
        upcoming.push({
          videoId: it.id,
          channelId: it.snippet.channelId,
          title: it.snippet.title,
          scheduledFor: d.scheduledStartTime,
          thumbnail: `https://i.ytimg.com/vi/${it.id}/hqdefault.jpg`,
        });
      }
    }
  }
  return finalize(live, upcoming, "api", CREATORS.length);
}

/** Parses a channel's /live page. Exported for tests. */
export function parseLivePage(html: string, channelId: string): { live?: LiveStream; upcoming?: UpcomingStream } {
  const videoId = html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/)?.[1];
  if (!videoId) return {};
  const status = html.match(/"playabilityStatus":\{"status":"(\w+)"/)?.[1];
  const start = html.indexOf('"videoDetails":{');
  const details = start >= 0 ? html.slice(start, start + 12000).replace(/"shortDescription":"(?:[^"\\]|\\.)*"/, "") : "";
  const detailsChannel = details.match(/"channelId":"(UC[\w-]{22})"/)?.[1];
  // The /live page of a channel that is offline can point at someone else's stream: ignore those.
  if (detailsChannel && detailsChannel !== channelId) return {};
  const title = decodeEntities(
    html.match(/<meta name="title" content="([^"]*)"/)?.[1] ?? details.match(/"title":"((?:[^"\\]|\\.)*)"/)?.[1] ?? "Live stream",
  );
  const isLive = /"isLiveNow":true/.test(html) || /"isLive":true/.test(details);
  const isUpcoming = /"isUpcoming":true/.test(details);

  if (status === "OK" && isLive && !isUpcoming) {
    const runs = html.match(/"videoViewCountRenderer":\{"viewCount":\{"runs":\[\{"text":"([\d,.]+)"\},\{"text":" watching/)?.[1];
    const viewers = runs ? Number(runs.replace(/[,.]/g, "")) : null;
    return {
      live: {
        videoId,
        channelId,
        title,
        viewers,
        startedAt: html.match(/"startTimestamp":"([^"]+)"/)?.[1] ?? null,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault_live.jpg`,
      },
    };
  }
  const scheduled = html.match(/"scheduledStartTime":"(\d+)"/)?.[1];
  if (isUpcoming && scheduled) {
    const t = Number(scheduled) * 1000;
    if (t > Date.now() - 2 * 60 * 60 * 1000 && t < Date.now() + UPCOMING_WINDOW_MS) {
      return {
        upcoming: {
          videoId,
          channelId,
          title,
          scheduledFor: new Date(t).toISOString(),
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        },
      };
    }
  }
  return {};
}

async function liveViaPages(): Promise<LiveStatus> {
  const results = await pool(CREATORS, 8, async (c) => {
    const res = await fetch(`https://www.youtube.com/channel/${c.channelId}/live`, {
      headers: PAGE_HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`live page ${res.status}`);
    return parseLivePage(await res.text(), c.channelId);
  });
  const live: LiveStream[] = [];
  const upcoming: UpcomingStream[] = [];
  let checked = 0;
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    checked++;
    if (r.value.live) live.push(r.value.live);
    if (r.value.upcoming) upcoming.push(r.value.upcoming);
  }
  if (checked === 0) throw new Error("no live pages could be read");
  return finalize(live, upcoming, "page", checked);
}

function finalize(live: LiveStream[], upcoming: UpcomingStream[], mode: LiveStatus["mode"], checked: number): LiveStatus {
  const dedupe = <T extends { videoId: string }>(arr: T[]) => [...new Map(arr.map((x) => [x.videoId, x])).values()];
  return {
    live: dedupe(live).sort((a, b) => (b.viewers ?? 0) - (a.viewers ?? 0)),
    upcoming: dedupe(upcoming).sort((a, b) => (a.scheduledFor ?? "").localeCompare(b.scheduledFor ?? "")),
    checkedAt: new Date().toISOString(),
    mode,
    channelsChecked: checked,
  };
}

/** Who is live across the S8UL network. Cached for about a minute. */
export async function getLiveStatus(): Promise<LiveStatus> {
  "use cache";
  cacheLife("live");
  const key = apiKey();
  if (key) {
    try {
      return await liveViaApi(key);
    } catch (err) {
      console.warn("[youtube] API live check failed, falling back to pages:", (err as Error).message);
    }
  }
  try {
    return await liveViaPages();
  } catch (err) {
    console.warn("[youtube] live check unavailable:", (err as Error).message);
    return { live: [], upcoming: [], checkedAt: new Date().toISOString(), mode: "unavailable", channelsChecked: 0 };
  }
}
