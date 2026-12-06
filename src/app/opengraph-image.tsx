import { ImageResponse } from "next/og";
import { CREATORS } from "@/data/creators";
import { DIVISIONS } from "@/data/esports";
import { TITLE_COUNT } from "@/data/hall-of-fame";
import { getLogoDataUrl } from "@/lib/brand";
import { formatCompact } from "@/lib/format";

export const alt = "S8UL: live creators, esports, Hall of Fame and merch in one place";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card shown when the preview link is shared in chats. Labelled as a concept, like the site itself. */
export default async function OpengraphImage() {
  const logo = await getLogoDataUrl();
  const subs = CREATORS.reduce((sum, c) => sum + (c.subscribers ?? 0), 0);
  const stats: [string, string][] = [
    [`${formatCompact(subs)}+`, "Subscribers"],
    [String(CREATORS.length), "Creators"],
    [String(DIVISIONS.length), "Divisions"],
    [String(TITLE_COUNT), "Titles"],
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#05070b", color: "#e9eef5", padding: "60px 64px" }}>
        <div
          style={{
            position: "absolute",
            top: -300,
            left: -220,
            width: 820,
            height: 820,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(185,246,60,0.20), rgba(5,7,11,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -340,
            right: -160,
            width: 820,
            height: 820,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(47,123,255,0.24), rgba(5,7,11,0) 65%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 5, color: "#b9f63c", textTransform: "uppercase" }}>
            <div style={{ width: 14, height: 14, borderRadius: 9999, background: "#ff2e4d" }} />
            Live hub · Creators · Esports · Merch
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 1, letterSpacing: -6, color: "#ffffff" }}>S8UL</div>
            <div style={{ fontSize: 42, marginTop: 10, color: "#b9f63c", letterSpacing: 2, textTransform: "uppercase" }}>Same roots. New heights.</div>
          </div>

          <div style={{ display: "flex", gap: 52 }}>
            {stats.map(([value, label]) => (
              <div key={label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 54, color: "#ffffff" }}>{value}</div>
                <div style={{ fontSize: 18, letterSpacing: 4, color: "#8a96a8", textTransform: "uppercase" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {logo ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 360 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
            <img src={logo} width={330} height={442} alt="" />
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            top: 56,
            right: 64,
            display: "flex",
            fontSize: 16,
            letterSpacing: 4,
            color: "#8a96a8",
            textTransform: "uppercase",
            border: "1px solid rgba(255,255,255,0.15)",
            padding: "6px 12px",
          }}
        >
          Concept redesign
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "linear-gradient(90deg, #b9f63c, #2f7bff)" }} />
      </div>
    ),
    size,
  );
}
