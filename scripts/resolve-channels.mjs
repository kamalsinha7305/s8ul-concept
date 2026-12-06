#!/usr/bin/env node
/**
 * Resolves the S8UL creator YouTube handles into channel IDs, avatars,
 * banners and subscriber counts, and writes src/data/channels.generated.json.
 *
 * - With YOUTUBE_API_KEY set (env or .env.local): uses channels.list?forHandle= (1 quota unit each).
 * - Without a key: reads the public channel page once per creator.
 *
 * Usage: node scripts/resolve-channels.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "src", "data", "channels.generated.json");

function loadKey() {
  if (process.env.YOUTUBE_API_KEY) return process.env.YOUTUBE_API_KEY;
  const envFile = path.join(root, ".env.local");
  if (!existsSync(envFile)) return "";
  const m = readFileSync(envFile, "utf8").match(/^YOUTUBE_API_KEY=(.*)$/m);
  return m ? m[1].trim().replace(/^["']|["']$/g, "") : "";
}

// Handles as listed on s8ul.live (checked 2026-12-06).
const HANDLES = [
  "S8ULGG", "8bitBinks69", "MortaLyt", "PAYALGAMING", "soulregaltos9810", "SnaxGaming",
  "8bitthug", "8bitGoldygg", "ketan_k18", "8bitMAMBA", "MAVIOP", "8bitbeg4mercy2",
  "8bitMafia", "8bitrebel", "SoulAman", "SOULVipeR18", "KrutikaPlays", "AnkkitaC",
  "MilikyaMili", "sherlockgaming", "SouLZeref", "S8ULSID", "Jokerkihavelii",
  "kaztrogamingyt", "8bit_PitajiPlayz", "8bitRusherwOw", "8bitHeadFlickerr",
  "mazyislive", "s8ulpothead", "8bitjuicy153", "WILLYGAMINGG",
];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

function parseCount(text) {
  if (!text) return null;
  const m = text.replace(/,/g, "").match(/([\d.]+)\s*(thousand|million|billion|lakh|crore|[KMB])?/i);
  if (!m) return null;
  const n = parseFloat(m[1]);
  const unit = (m[2] || "").toLowerCase();
  const mult = { k: 1e3, thousand: 1e3, m: 1e6, million: 1e6, b: 1e9, billion: 1e9, lakh: 1e5, crore: 1e7 }[unit] || 1;
  return Math.round(n * mult);
}

async function viaApi(handle, key) {
  const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,brandingSettings&forHandle=${encodeURIComponent("@" + handle)}&key=${key}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API ${res.status}`);
  const json = await res.json();
  const c = json.items?.[0];
  if (!c) throw new Error("not found");
  return {
    channelId: c.id,
    title: c.snippet.title,
    avatar: c.snippet.thumbnails?.high?.url || c.snippet.thumbnails?.default?.url || null,
    banner: c.brandingSettings?.image?.bannerExternalUrl || null,
    subscribers: c.statistics?.hiddenSubscriberCount ? null : Number(c.statistics?.subscriberCount ?? 0),
    views: Number(c.statistics?.viewCount ?? 0),
    videos: Number(c.statistics?.videoCount ?? 0),
  };
}

async function viaPage(handle) {
  const res = await fetch(`https://www.youtube.com/@${handle}`, {
    headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9", cookie: "CONSENT=YES+1; SOCS=CAI" },
  });
  if (!res.ok) throw new Error(`page ${res.status}`);
  const html = await res.text();
  const channelId =
    html.match(/<meta itemprop="identifier" content="(UC[\w-]{22})"/)?.[1] ||
    html.match(/"externalId":"(UC[\w-]{22})"/)?.[1] ||
    html.match(/"channelId":"(UC[\w-]{22})"/)?.[1];
  if (!channelId) throw new Error("no channel id");
  const title =
    html.match(/"pageHeaderViewModel":\{"title":\{"dynamicTextViewModel":\{"text":\{"content":"([^"]+)"/)?.[1] ??
    html.match(/<meta property="og:title" content="([^"]+)"/)?.[1] ??
    handle;
  const avatar = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? null;
  const banner = html.match(/"banner":\{"imageBannerViewModel":\{"image":\{"sources":\[\{"url":"([^"]+)"/)?.[1]?.split("=")[0] ?? null;
  // The channel's own header carries "<n> subscribers[, <n> videos]"; other matches belong to featured channels.
  const header = html.match(/"accessibilityLabel":"([^"]*?) subscribers(?:, ([^"]*?) videos)?"/);
  const subText = header?.[1];
  const vidText = header?.[2];
  return {
    channelId,
    title: title.replace(/&amp;/g, "&").replace(/&#39;/g, "'"),
    avatar: avatar ? avatar.replace(/=s\d+.*$/, "=s240-c-k-c0x00ffffff-no-rj") : null,
    banner: banner ? banner + "=w2120-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj" : null,
    subscribers: parseCount(subText),
    views: null,
    videos: parseCount(vidText),
  };
}

const key = loadKey();
console.log(key ? "Using YouTube Data API" : "No API key: reading public channel pages");

const out = {};
for (const handle of HANDLES) {
  try {
    out[handle] = { handle, ...(key ? await viaApi(handle, key) : await viaPage(handle)) };
    console.log(`✓ @${handle.padEnd(20)} ${out[handle].channelId}  subs=${out[handle].subscribers ?? "?"}`);
  } catch (err) {
    console.warn(`✗ @${handle}: ${err.message}`);
  }
  await new Promise((r) => setTimeout(r, 250));
}

writeFileSync(OUT, JSON.stringify({ resolvedAt: new Date().toISOString(), channels: out }, null, 2) + "\n");
console.log(`\nWrote ${Object.keys(out).length}/${HANDLES.length} channels to ${path.relative(root, OUT)}`);
