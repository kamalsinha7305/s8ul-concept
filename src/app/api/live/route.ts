import { connection } from "next/server";
import { getLiveStatus } from "@/lib/youtube";

/**
 * GET /api/live: who is live across the S8UL network.
 * Polled by the browser every two minutes. The data itself is cached on the server
 * (cacheLife "live"), and the CDN may reuse a response for 60 seconds.
 */
export async function GET() {
  await connection();
  const status = await getLiveStatus();
  return Response.json(status, {
    headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=120" },
  });
}
