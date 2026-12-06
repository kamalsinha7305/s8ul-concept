import { SOURCES } from "./site";

export type Platform = "Mobile" | "PC" | "Console" | "Chess";

export interface Player {
  ign: string;
  name?: string;
  country: string; // ISO-ish code used for the flag label
}

export interface Division {
  id: string;
  game: string;
  team?: string;
  platform: Platform;
  players: Player[];
  coach?: string;
  asOf: string;
  highlight?: string;
  badges?: string[];
  accent: string;
}

/**
 * Rosters and highlights as listed on Wikipedia's S8UL Esports article (read 2026-12-06),
 * plus news sources linked in the Hall of Fame. Rosters change often: each card shows its "as of" date.
 */
export const DIVISIONS: Division[] = [
  {
    id: "bgmi",
    game: "BGMI",
    team: "iQOO SouL",
    platform: "Mobile",
    players: [
      { ign: "Nakul", name: "Nakul Sharma", country: "IN" },
      { ign: "Goblin", name: "Harsh Paudwal", country: "IN" },
      { ign: "LEGIT", name: "Yash Choudhary", country: "IN" },
      { ign: "Jokerr", name: "Khush Singh", country: "IN" },
      { ign: "Thunder", name: "Aaryaman Seth", country: "IN" },
    ],
    coach: "Ayogi (Rahul)",
    asOf: "Sep 2025",
    highlight: "BGIS 2026 & BMSD 2026 champions. Through to the PMGC 2026 Grand Finals.",
    badges: ["Flagship", "PMGC 2026"],
    accent: "#ffb020",
  },
  {
    id: "pokemon-unite",
    game: "Pokémon UNITE",
    platform: "Mobile",
    players: [
      { ign: "All Might", name: "Manmohan Singh", country: "IN" },
      { ign: "KAi", name: "Darshan Nate", country: "IN" },
      { ign: "Novaa", name: "Anklesh Satelkar", country: "IN" },
      { ign: "Wolf", name: "Naitik Jain", country: "IN" },
      { ign: "Qing", name: "MD Sarim Hasan", country: "IN" },
    ],
    coach: 'Aditya "Reapy" Bhujbal',
    asOf: "Apr 2026",
    highlight: "India champions 2023, 2024, 2025 and 2026. Headed to the 2026 World Championships.",
    badges: ["Worlds 2026"],
    accent: "#ffcc00",
  },
  {
    id: "honor-of-kings",
    game: "Honor of Kings",
    platform: "Mobile",
    players: [
      { ign: "Kong", name: "Ang Xinhao", country: "CN" },
      { ign: "Doofy", country: "NP" },
      { ign: "Darkness", name: "Saad Khan", country: "IN" },
      { ign: "Meruem", name: "Hayrambh Monga", country: "IN" },
      { ign: "Xtreme", name: "Prabhat Kumar", country: "IN" },
      { ign: "XesoL", country: "IN" },
      { ign: "KAEL", name: "Saurabh Jagadale", country: "IN" },
      { ign: "Kyurem", name: "Rahul Lavhate", country: "IN" },
    ],
    coach: "Su 'SuHongHong' Hongbo",
    asOf: "May 2026",
    highlight: "Won the HoK International Championship 2026 India Qualifier and qualified for the HoK World Cup at EWC 2026.",
    badges: ["EWC 2026"],
    accent: "#e9b949",
  },
  {
    id: "valorant",
    game: "VALORANT",
    platform: "PC",
    players: [
      { ign: "Anq", name: "Ilya Matyash", country: "RU" },
      { ign: "RvK", name: "Rishi Vijayakumar", country: "IN" },
      { ign: "SkRossi", name: "Ganesh Gangadhar", country: "IN" },
      { ign: "xexxar", name: "Alen Kadyrbayev", country: "KZ" },
      { ign: "Yuvi", name: "Yuvraj Singh", country: "IN" },
    ],
    coach: 'Vikrant "Hacker" Pujari',
    asOf: "Mar 2026",
    highlight: "VCSA Split 1 2026 champions.",
    accent: "#ff4655",
  },
  {
    id: "league-of-legends",
    game: "League of Legends",
    platform: "PC",
    players: [
      { ign: "infii", name: "Aakash Shandilya", country: "IN" },
      { ign: "Kat Bot", name: "Akshaj Shenoy", country: "IN" },
      { ign: "Lotus", name: "Mihir Ranjan", country: "IN" },
      { ign: "Nero", name: "Ahmed Shahid", country: "IN" },
      { ign: "Deadcorporal", name: "Sanindhya Malik", country: "IN" },
      { ign: "KAKA", country: "IN" },
      { ign: "Panda", country: "IN" },
    ],
    coach: "Su 'SuHongHong' Hongbo",
    asOf: "Sep 2025",
    highlight: "Legends Ascend South Asia 2025 champions.",
    accent: "#c89b3c",
  },
  {
    id: "apex",
    game: "Apex Legends",
    platform: "PC",
    players: [
      { ign: "Sharky", name: "Rick Wirth", country: "AU" },
      { ign: "jesko", name: "Benjamin Spaseki", country: "AU" },
      { ign: "Legacy", name: "Tom Canty", country: "AU" },
    ],
    coach: "Harrison 'Rogers' Rogers",
    asOf: "2026",
    highlight: "Top 5 at the ALGS 2026 Championship. EWC 2026 roster.",
    badges: ["EWC 2026"],
    accent: "#da292a",
  },
  {
    id: "pubg",
    game: "PUBG: Battlegrounds",
    platform: "PC",
    players: [
      { ign: "ADOUZ1E", name: "Roman Zinovev", country: "RU" },
      { ign: "Bestoloch", name: "Andrey Ionov", country: "RU" },
      { ign: "f1lfirst", name: "Mansur Tsimpaev", country: "RU" },
      { ign: "Molodoct", name: "Nikita Odobesku", country: "RU" },
    ],
    coach: 'Yermek "Ermaak" Torebekov',
    asOf: "Apr 2026",
    highlight: "PUBG India Challenge 2026 champions.",
    accent: "#f2a900",
  },
  {
    id: "warzone",
    game: "Call of Duty: Warzone",
    platform: "PC",
    players: [
      { ign: "Rxul", name: "Raul Mercado III", country: "US" },
      { ign: "Clumizy", name: "Chris Paez", country: "US" },
      { ign: "Rated", name: "Rhys Prince", country: "GB" },
    ],
    asOf: "Apr 2026",
    highlight: "EWC 2026 roster, announced 30 April 2026.",
    badges: ["EWC 2026"],
    accent: "#7cc242",
  },
  {
    id: "fortnite",
    game: "Fortnite",
    platform: "PC",
    players: [
      { ign: "Kaan", name: "Kaan Tafli", country: "DE" },
      { ign: "Faded", name: "David Ciubotariu", country: "FR" },
    ],
    asOf: "Apr 2026",
    highlight: "Qualified for the Reload Elite Series 2026 Championship in Paris.",
    badges: ["EWC 2026"],
    accent: "#9d4dbb",
  },
  {
    id: "free-fire",
    game: "Free Fire",
    platform: "Mobile",
    players: [
      { ign: "PRINXZ", country: "IN" },
      { ign: "TROLL", name: "Naitik Sharma", country: "IN" },
      { ign: "JACK07", country: "IN" },
      { ign: "BUNNY", country: "IN" },
      { ign: "NOOR", country: "IN" },
    ],
    asOf: "Jun 2026",
    highlight: "Top 4 at the Free Fire MAX India Cup 2025.",
    accent: "#ff6a00",
  },
  {
    id: "mlbb",
    game: "Mobile Legends",
    platform: "Mobile",
    players: [
      { ign: "Anti", country: "IN" },
      { ign: "J", country: "IN" },
      { ign: "Ronn", name: "Muhammad Syahroni", country: "ID" },
      { ign: "Bobe", name: "Bikash Tamang", country: "NP" },
      { ign: "Radium", name: "Chirag", country: "IN" },
      { ign: "APEX", name: "Muhammad Saad", country: "IN" },
    ],
    asOf: "Mar 2026",
    accent: "#4aa3ff",
  },
  {
    id: "ea-fc",
    game: "EA Sports FC",
    platform: "Console",
    players: [
      { ign: "Jonny", name: "Jonny Wirth", country: "DE" },
      { ign: "Fouma", name: "Julien Perbal", country: "FR" },
      { ign: "Krusher", name: "Aditya Chadha", country: "IN" },
    ],
    asOf: "Apr 2026",
    highlight: "Jonny finished top 8 at EWC 2025.",
    badges: ["EWC 2026"],
    accent: "#00d26a",
  },
  {
    id: "fgc",
    game: "Tekken 8 · SF6 · Fatal Fury",
    platform: "Console",
    players: [
      { ign: "Tetsu", name: "Akhil Kakar", country: "DE" },
      { ign: "Soul", name: "Gurashish Singh", country: "IN" },
      { ign: "Arhaan", name: "Sameer Khan", country: "IN" },
      { ign: "Weak Akuma", name: "Nakul", country: "IN" },
      { ign: "B_Haunt", country: "IN" },
    ],
    asOf: "Apr 2026",
    highlight: "Fighting game squad fielded for EWC 2026.",
    badges: ["EWC 2026"],
    accent: "#ff3d7f",
  },
  {
    id: "chess",
    game: "Chess",
    platform: "Chess",
    players: [
      { ign: "Nihal Sarin", country: "IN" },
      { ign: "Aravindh Chithambaram", country: "IN" },
      { ign: "Pranesh M", country: "IN" },
    ],
    asOf: "Apr 2026",
    highlight: "Aravindh Chithambaram won the DreamHack Atlanta 2026 Road to EWC qualifier.",
    badges: ["EWC 2026"],
    accent: "#e8e8e8",
  },
  {
    id: "trackmania",
    game: "TrackMania",
    platform: "PC",
    players: [
      { ign: "Neal", name: "Neal Kamdar", country: "US" },
      { ign: "Spark", name: "Kunal Upreti", country: "IN" },
      { ign: "Whizzy", name: "Alexander Page", country: "GB" },
    ],
    asOf: "Apr 2026",
    highlight: "Spark won the Trackmania India Cup and Asia Cup 2026.",
    accent: "#2fd3c8",
  },
  {
    id: "pokemon-go",
    game: "Pokémon GO",
    platform: "Mobile",
    players: [{ ign: "Beelzeboy", name: "Ved Bamb", country: "IN" }],
    asOf: "Mar 2026",
    highlight: "Signed Beelzeboy, the 2025 Pokémon GO World Champion.",
    accent: "#3b8bff",
  },
];

export const ESPORTS_SOURCE = SOURCES.wikipedia;

export const PLATFORMS: Platform[] = ["Mobile", "PC", "Console", "Chess"];

export const FLAG: Record<string, string> = {
  IN: "🇮🇳",
  CN: "🇨🇳",
  NP: "🇳🇵",
  RU: "🇷🇺",
  KZ: "🇰🇿",
  AU: "🇦🇺",
  US: "🇺🇸",
  GB: "🇬🇧",
  DE: "🇩🇪",
  FR: "🇫🇷",
  ID: "🇮🇩",
};
