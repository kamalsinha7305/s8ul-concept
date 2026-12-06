# S8UL: concept redesign

**Live preview:** https://s8ul-concept.vercel.app

A gaming-themed, single-site redesign for S8UL that brings the live creators hub, esports, Hall of Fame and the official store together. It was built as a pitch.

> **Unofficial fan-made concept.** It is not affiliated with or endorsed by S8UL. Names, logos and content belong to their owners. The site sets `noindex`, and a disclaimer sits in every footer. Run it locally or share a private preview with S8UL directly. Don't publish it as if it were the official site.

## What's inside

| Route | What it does |
|---|---|
| `/` | Boot screen, particle hero, live ticker, a **Live now** strip with a next-up countdown, network stats, latest uploads, game marquee, jersey spotlight and Hall of Fame teaser |
| `/live` | **Live hub**: a theater player for whoever is on air, live and scheduled lists (with calendar reminders) and the offline roster. **Squad View** watches up to 4 streams at once with one-click audio focus. |
| `/creators` | All 31 channels as "player cards": rank, power bar, live ring, search, and filters for Live, Founders and 1M+ |
| `/creators/[slug]` | Creator profile: banner, stats and network rank, a player that switches to the live stream automatically, recent uploads and shorts |
| `/videos` | ~300 recent uploads with real view counts: creator chips, a Videos/Shorts toggle, sort, search and theater modal |
| `/merch` | Live prices and stock from **s8ul.club**: size chips (sold out struck through), front/back flip, the jersey's five stars. "Buy" opens the exact size on s8ul.club. |
| `/esports` | EWC 2026 banner, recent title cards and 16 division cards with rosters, coaches and flags, filterable by platform |
| `/hall-of-fame` | Trophy cabinet counters and a scroll-driven timeline of titles, awards and milestones (2018–2026), each linked to its source |

**Gaming layer:** XP and levels, 12 achievements with toasts (saved in the browser), a Konami-code "God Mode" theme (↑↑↓↓←→←→BA), a crosshair cursor, synthesized UI sounds (off by default), glitch and decode text, 3D tilt cards, HUD page transitions and confetti. Everything respects *reduce motion*.

**Reliability:** every data section has a loading state, a friendly empty state and a cached fallback, so no section ever shows a raw error. This fixes the "0 members", "404" and "Failed to retrieve clips" problems on s8ul.live today.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add a YouTube API key (see below)
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`.

### YouTube API key (optional, recommended)

Without a key, the site still works. It reads YouTube's public RSS feeds and live pages, and uses a saved subscriber snapshot. A key makes live detection faster and keeps subscriber counts fresh:

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project and enable **YouTube Data API v3**.
2. Go to **APIs & Services → Credentials → Create credentials → API key**. Restrict the key to the YouTube Data API.
3. Put it in `.env.local` as `YOUTUBE_API_KEY=...`. It is read only on the server and never reaches the browser.

**Quota:** each live check costs about 4 units (`videos.list` for the newest videos of all 31 channels, 50 IDs per unit). With the 60-second server cache, use stays far below the free 10,000 units a day. The site never calls `search.list`, which costs 100 units.

## How the data works

| Data | Source | Freshness |
|---|---|---|
| Live and scheduled streams | YouTube API (`videos.list`), or each channel's `/live` page without a key | cached 60s; the page polls every 2 min |
| Uploads and view counts | YouTube RSS feeds (free, no key) | 15 min |
| Subscribers, avatars, banners | YouTube API, else `src/data/channels.generated.json` | hours |
| Merch | `s8ul.club/products.json` (Shopify), else `src/data/merch-snapshot.json` | 15 min |
| Esports rosters, Hall of Fame | Curated in `src/data/esports.ts` and `src/data/hall-of-fame.ts`, with a source link per entry | edit by hand |

Built on Next.js 16 with **Cache Components** (`"use cache"` plus `cacheLife` profiles in `next.config.ts`). Pages are prerendered and refresh in the background, so they load instantly.

### Updating the creator list

Edit the roster in `src/data/creators.ts` and the handles in `scripts/resolve-channels.mjs`, then run:

```bash
node scripts/resolve-channels.mjs   # uses YOUTUBE_API_KEY if set, otherwise public channel pages
```

This rewrites `src/data/channels.generated.json` (channel IDs, avatars, banners, subscriber counts).

## Project layout

```
src/app/                 routes (live, creators, videos, merch, esports, hall-of-fame, api/live), icon and social card
src/components/          layout, home, live (LiveHub, SquadView), creators, media, merch, esports, fame, fx, ui, providers
src/lib/                 youtube.ts, shop.ts, brand.ts, format.ts, game/ (achievements, sounds)
src/data/                creators, esports, hall-of-fame, site config, generated channel and merch snapshots
scripts/                 resolve-channels.mjs
```

## Ideas for phase 2

- **Partners / media-kit page:** audience reach, sponsors, a "Partner with S8UL" form
- **Jersey customizer:** preview your name and number, then buy on s8ul.club
- **Go-live alerts:** an installable PWA with push notifications for favourite creators
- **Fan accounts:** Discord login, pick'em predictions, XP leaderboard
- **Clips with community voting** (a working version of the broken Clips page), **stream schedule calendar**, **Hindi/English toggle**, and a mini aim-trainer behind the easter egg
