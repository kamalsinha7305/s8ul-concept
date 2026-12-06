import generated from "./channels.generated.json";
import type { Creator, CreatorLite, CreatorTag } from "@/lib/types";

/**
 * The 31 S8UL creator channels, in the order s8ul.live lists them.
 * Channel IDs, avatars, banners and subscriber snapshots come from
 * `node scripts/resolve-channels.mjs` (src/data/channels.generated.json).
 */
const ROSTER: { handle: string; name: string; slug: string; tags?: CreatorTag[]; realName?: string }[] = [
  { handle: "S8ULGG", name: "S8UL", slug: "s8ul", tags: ["official"] },
  { handle: "MortaLyt", name: "MortaL", slug: "mortal", tags: ["founder"], realName: "Naman Mathur" },
  { handle: "8bitthug", name: "8bit Thug", slug: "8bit-thug", tags: ["founder"], realName: "Animesh Agarwal" },
  { handle: "8bitGoldygg", name: "8bit Goldy", slug: "8bit-goldy", tags: ["founder"], realName: "Lokesh Jain" },
  { handle: "PAYALGAMING", name: "Payal Gaming", slug: "payal-gaming" },
  { handle: "Jokerkihavelii", name: "Joker Ki Haveli", slug: "joker-ki-haveli" },
  { handle: "SnaxGaming", name: "Snax Gaming", slug: "snax-gaming" },
  { handle: "soulregaltos9810", name: "SouL Regaltos", slug: "soul-regaltos" },
  { handle: "8bitMAMBA", name: "8bit Mamba", slug: "8bit-mamba" },
  { handle: "kaztrogamingyt", name: "Kaztro Gaming", slug: "kaztro-gaming" },
  { handle: "ketan_k18", name: "K18", slug: "k18" },
  { handle: "SOULVipeR18", name: "SouL Viper", slug: "soul-viper" },
  { handle: "MAVIOP", name: "Mavi", slug: "mavi" },
  { handle: "SoulAman", name: "SouL Aman", slug: "soul-aman" },
  { handle: "KrutikaPlays", name: "Krutika Plays", slug: "krutika-plays" },
  { handle: "S8ULSID", name: "S8UL Sid", slug: "s8ul-sid" },
  { handle: "8bitrebel", name: "8bit Rebel", slug: "8bit-rebel" },
  { handle: "8bitbeg4mercy2", name: "8bit Beg4Mercy", slug: "8bit-beg4mercy" },
  { handle: "8bitMafia", name: "8bit Mafia", slug: "8bit-mafia" },
  { handle: "AnkkitaC", name: "Ankkita C", slug: "ankkita-c" },
  { handle: "8bitBinks69", name: "8bit Binks", slug: "8bit-binks" },
  { handle: "SouLZeref", name: "SouL Zeref", slug: "soul-zeref" },
  { handle: "MilikyaMili", name: "Mili Kya Mili", slug: "mili-kya-mili" },
  { handle: "mazyislive", name: "Mazy Is Live", slug: "mazy-is-live" },
  { handle: "sherlockgaming", name: "Sherlock Gaming", slug: "sherlock-gaming" },
  { handle: "WILLYGAMINGG", name: "Willy Gaming", slug: "willy-gaming" },
  { handle: "s8ulpothead", name: "S8UL Pothead", slug: "s8ul-pothead" },
  { handle: "8bit_PitajiPlayz", name: "8bit Pitaji Playz", slug: "8bit-pitaji-playz" },
  { handle: "8bitHeadFlickerr", name: "8bit HeadFlicker", slug: "8bit-headflicker" },
  { handle: "8bitRusherwOw", name: "8bit Rusher", slug: "8bit-rusher" },
  { handle: "8bitjuicy153", name: "8bit Juicy", slug: "8bit-juicy" },
];

type Generated = {
  resolvedAt: string;
  channels: Record<
    string,
    {
      handle: string;
      channelId: string;
      title: string;
      avatar: string | null;
      banner: string | null;
      subscribers: number | null;
      videos: number | null;
    }
  >;
};

const data = generated as Generated;

export const CHANNELS_RESOLVED_AT = data.resolvedAt;

export const CREATORS: Creator[] = ROSTER.flatMap((r) => {
  const g = data.channels[r.handle];
  if (!g) return [];
  return [
    {
      slug: r.slug,
      name: r.name,
      handle: r.handle,
      channelId: g.channelId,
      avatar: g.avatar,
      banner: g.banner,
      subscribers: g.subscribers,
      videos: g.videos,
      tags: r.tags ?? [],
      realName: r.realName,
    },
  ];
});

export const CREATOR_BY_CHANNEL = new Map(CREATORS.map((c) => [c.channelId, c]));
export const CREATOR_BY_SLUG = new Map(CREATORS.map((c) => [c.slug, c]));

export function toLite(c: Creator): CreatorLite {
  return {
    slug: c.slug,
    name: c.name,
    handle: c.handle,
    channelId: c.channelId,
    avatar: c.avatar,
    subscribers: c.subscribers,
    tags: c.tags,
  };
}

export function youtubeUrl(c: Pick<Creator, "handle">) {
  return `https://www.youtube.com/@${c.handle}`;
}
