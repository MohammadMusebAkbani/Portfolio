import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

/**
 * Social sharing image (placeholder design generated at build time).
 * Replace with a custom 1200×630 image by adding src/app/opengraph-image.png and deleting this file.
 */
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B0D10",
          color: "#E8ECF2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#929BA8" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#72C6A0" }} />
          {profile.availability.label}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05, maxWidth: 960 }}>
            {profile.hero.heading}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #252B35",
            paddingTop: 32,
            fontSize: 28,
          }}
        >
          <div style={{ display: "flex", fontWeight: 600 }}>{profile.name}</div>
          <div style={{ display: "flex", color: "#8BAEFF" }}>{profile.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
