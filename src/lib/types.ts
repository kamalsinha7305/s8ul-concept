export type CreatorTag = "official" | "founder";

export interface Creator {
  slug: string;
  name: string;
  handle: string;
  channelId: string;
  avatar: string | null;
  banner: string | null;
  subscribers: number | null;
  videos: number | null;
  tags: CreatorTag[];
  realName?: string;
}

/** A creator reduced to what client components need (keeps payloads small). */
export interface CreatorLite {
  slug: string;
  name: string;
  handle: string;
  channelId: string;
  avatar: string | null;
  subscribers: number | null;
  tags: CreatorTag[];
}

export interface FeedVideo {
  videoId: string;
  channelId: string;
  title: string;
  publishedAt: string;
  views: number | null;
  thumbnail: string;
  isShort: boolean;
  url: string;
}

export interface LiveStream {
  videoId: string;
  channelId: string;
  title: string;
  viewers: number | null;
  startedAt: string | null;
  thumbnail: string;
}

export interface UpcomingStream {
  videoId: string;
  channelId: string;
  title: string;
  scheduledFor: string | null;
  thumbnail: string;
}

export type LiveMode = "api" | "page" | "unavailable";

export interface LiveStatus {
  live: LiveStream[];
  upcoming: UpcomingStream[];
  checkedAt: string;
  mode: LiveMode;
  channelsChecked: number;
}

export interface ProductImage {
  src: string;
  width: number | null;
  height: number | null;
  alt: string;
}

export interface ProductVariant {
  id: number;
  size: string;
  price: number;
  available: boolean;
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  subtitle: string;
  description: string[];
  stars: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  minPrice: number;
  maxPrice: number;
  available: boolean;
  limited: boolean;
  url: string;
}

export interface ShopData {
  products: Product[];
  source: "live" | "snapshot";
  fetchedAt: string;
}
