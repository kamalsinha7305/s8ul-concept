import { cacheLife } from "next/cache";
import { LOGO_URL } from "@/data/site";

/** The S8UL logo as a data URL for generated images (favicon, social card). Null if the store is unreachable. */
export async function getLogoDataUrl(): Promise<string | null> {
  "use cache";
  cacheLife("weeks");
  try {
    const res = await fetch(LOGO_URL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "image/png";
    return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  } catch {
    return null;
  }
}
