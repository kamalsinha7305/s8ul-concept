import { cacheLife } from "next/cache";
import snapshot from "@/data/merch-snapshot.json";
import { STORE_URL } from "@/data/site";
import { decodeEntities } from "./format";
import type { Product, ShopData } from "./types";

interface ShopifyProduct {
  id: number;
  title: string;
  handle: string;
  body_html: string;
  images: { src: string; width: number | null; height: number | null; alt: string | null }[];
  variants: { id: number; title: string; price: string; available: boolean }[];
}

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

function htmlToParagraphs(html: string): string[] {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|h\d)>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

export function mapProduct(p: ShopifyProduct): Product {
  const [title, ...rest] = p.title.split("|").map((s) => s.trim());
  const paragraphs = htmlToParagraphs(p.body_html ?? "");
  const stars = paragraphs.filter((l) => l.startsWith("★")).map((l) => l.replace(/^★\s*/, ""));
  const description = paragraphs.filter((l) => !l.startsWith("★"));
  const variants = p.variants
    .map((v) => ({ id: v.id, size: v.title, price: Number(v.price), available: v.available }))
    .sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a.size);
      const ib = SIZE_ORDER.indexOf(b.size);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  const prices = variants.map((v) => v.price);
  return {
    id: p.id,
    handle: p.handle,
    title,
    subtitle: rest.join(" | "),
    description,
    stars,
    images: p.images.map((img, i) => ({
      src: img.src.split("?")[0],
      width: img.width,
      height: img.height,
      alt: img.alt || `${p.title}, image ${i + 1}`,
    })),
    variants,
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    available: variants.some((v) => v.available),
    limited: /limited/i.test(p.title),
    url: `${STORE_URL}/products/${p.handle}`,
  };
}

/** Jerseys first, then everything else. */
function byJerseyFirst(a: Product, b: Product) {
  return Number(/jersey/i.test(b.title)) - Number(/jersey/i.test(a.title));
}

function fromSnapshot(): ShopData {
  return {
    products: (snapshot.products as ShopifyProduct[]).map(mapProduct).sort(byJerseyFirst),
    source: "snapshot",
    fetchedAt: snapshot.capturedAt,
  };
}

/** Products from the official store (s8ul.club). Falls back to a saved snapshot so the page never breaks. */
export async function getShop(): Promise<ShopData> {
  "use cache";
  cacheLife("shop");
  try {
    const res = await fetch(`${STORE_URL}/products.json?limit=250`, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`store responded ${res.status}`);
    const json = (await res.json()) as { products: ShopifyProduct[] };
    if (!json.products?.length) throw new Error("store returned no products");
    const products = json.products.map(mapProduct).sort(byJerseyFirst);
    return { products, source: "live", fetchedAt: new Date().toISOString() };
  } catch (err) {
    console.warn("[shop] falling back to snapshot:", (err as Error).message);
    return fromSnapshot();
  }
}

export function variantUrl(product: Product, variantId?: number) {
  return variantId ? `${product.url}?variant=${variantId}` : product.url;
}
