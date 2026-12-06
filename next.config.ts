import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Who is live right now. Short-lived: refreshed in the background every minute.
    live: { stale: 30, revalidate: 60, expire: 180 },
    // Channel upload feeds (RSS, free).
    feed: { stale: 300, revalidate: 900, expire: 86400 },
    // Merch from s8ul.club.
    shop: { stale: 300, revalidate: 900, expire: 86400 },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.ytimg.com" },
      { protocol: "https", hostname: "yt3.ggpht.com" },
      { protocol: "https", hostname: "yt3.googleusercontent.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "s8ul.club" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
