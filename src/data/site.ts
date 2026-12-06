export const NAV = [
  { href: "/live", label: "Live", code: "01" },
  { href: "/creators", label: "Creators", code: "02" },
  { href: "/videos", label: "Videos", code: "03" },
  { href: "/esports", label: "Esports", code: "04" },
  { href: "/hall-of-fame", label: "Hall of Fame", code: "05" },
  { href: "/merch", label: "Merch", code: "06" },
] as const;

export const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@S8ULGG" },
  { label: "Instagram", href: "https://www.instagram.com/s8ul.esports/" },
  { label: "X", href: "https://x.com/S8ulesports" },
] as const;

export const STORE_URL = "https://s8ul.club";
export const LOGO_URL = "https://s8ul.club/cdn/shop/files/S8UL_allmode.png";
export const HERO_IMAGE_URL =
  "https://s8ul.club/cdn/shop/files/preview_images/e0fe354b34de4ff7b7a212c713ff53d0.thumbnail.0000000000.jpg";

export const SOURCES = {
  wikipedia: "https://en.wikipedia.org/wiki/S8UL_Esports",
  jersey: "https://s8ul.club/products/soul-new-jersey",
  bmsd2026: "https://khelnow.com/gaming/s8ul-crowned-bmsd-2026-champions-qualifies-for-pmgc-2026-kic-202610",
  pic2026: "https://www.pcquest.com/gaming/s8ul-bags-pic-2026-trophy-as-iqoo-soul-takes-its-firepower-global-12859508",
  pmgc2026: "https://www.mykhel.com/more-sports/s8ul-clinch-inaugural-pic-2026-title-iqoo-soul-qualify-for-pmgc-grand-finals-460659.html",
  unite2026:
    "https://www.tribuneindia.com/news/sports/s8ul-to-represent-india-at-pokemon-unite-world-championships-2026-after-winning-national-qualifier/",
  hok2026:
    "https://www.tribuneindia.com/news/sports/s8ul-to-represent-india-at-honor-of-kings-world-cup-at-ewc-2026-with-rs-28-crore-prize-pool/",
  kic2026: "https://indiantelevision.com/iworld/s8ul-wins-bmsd-2026-and-kic-india-qualifier-books-spots-at-global-events/",
  esportsAwards2022: "https://india.entrepreneur.com/?p=24170",
  gauntlet: "https://s8ul.club/products/the-gauntlet-limited-edition-iqoo-soul-jacket",
} as const;
