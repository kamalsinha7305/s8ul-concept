import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon: a neon "S8" badge (the full logo is unreadable at 32px). */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#b9f63c",
          color: "#05070b",
          borderRadius: 7,
          fontSize: 19,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        S8
      </div>
    ),
    size,
  );
}
