export type AchievementId =
  | "first-boot"
  | "tuned-in"
  | "squad-up"
  | "talent-spotter"
  | "binge-mode"
  | "tactician"
  | "historian"
  | "drip-check"
  | "fitting-room"
  | "completionist"
  | "god-mode"
  | "night-owl";

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  xp: number;
  icon: string;
  secret?: boolean;
}

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  "first-boot": { id: "first-boot", title: "Player One", description: "Booted up S8UL HQ", xp: 10, icon: "▶" },
  "tuned-in": { id: "tuned-in", title: "Tuned In", description: "Hit play on a stream", xp: 50, icon: "◉" },
  "squad-up": { id: "squad-up", title: "Squad Up", description: "Watched two or more streams in Squad View", xp: 75, icon: "▦" },
  "talent-spotter": { id: "talent-spotter", title: "Talent Spotter", description: "Scouted the creator roster", xp: 20, icon: "◎" },
  "binge-mode": { id: "binge-mode", title: "Binge Mode", description: "Opened the video vault", xp: 20, icon: "▤" },
  tactician: { id: "tactician", title: "Tactician", description: "Studied every esports division", xp: 20, icon: "⌖" },
  historian: { id: "historian", title: "Historian", description: "Reached the end of the Hall of Fame", xp: 40, icon: "♛" },
  "drip-check": { id: "drip-check", title: "Drip Check", description: "Visited the merch armory", xp: 20, icon: "◆" },
  "fitting-room": { id: "fitting-room", title: "Fitting Room", description: "Picked a jersey size", xp: 15, icon: "✓" },
  completionist: { id: "completionist", title: "Completionist", description: "Explored every section of the site", xp: 100, icon: "★" },
  "god-mode": { id: "god-mode", title: "God Mode", description: "↑ ↑ ↓ ↓ ← → ← → B A", xp: 150, icon: "⚡", secret: true },
  "night-owl": { id: "night-owl", title: "Night Owl", description: "Dropped in between midnight and 5 AM", xp: 30, icon: "☾", secret: true },
};

export const SECTIONS = ["/live", "/creators", "/videos", "/esports", "/hall-of-fame", "/merch"] as const;

export const SECTION_ACHIEVEMENT: Partial<Record<(typeof SECTIONS)[number], AchievementId>> = {
  "/creators": "talent-spotter",
  "/videos": "binge-mode",
  "/esports": "tactician",
  "/merch": "drip-check",
};

const RANKS = ["Rookie", "Contender", "Elite", "Pro", "Champion", "Legend"];
export const XP_PER_LEVEL = 100;

export function levelFor(xp: number) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  return {
    level,
    rank: RANKS[Math.min(level, RANKS.length) - 1],
    progress: (xp % XP_PER_LEVEL) / XP_PER_LEVEL,
  };
}

export const MAX_XP = Object.values(ACHIEVEMENTS).reduce((a, b) => a + b.xp, 0);
