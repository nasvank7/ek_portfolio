import { ImageResponse } from "next/og";
import { person } from "@/content/site";
import { brand } from "@/lib/brand";

export const alt = `${person.name} — ${person.role}`;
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
          background: brand.ink,
          color: brand.paper,
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: brand.mute }}>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: brand.accent }} />
            00:00:00:00
          </span>
          <span>{person.location}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 140, fontWeight: 900, letterSpacing: -6, lineHeight: 0.9, textTransform: "uppercase" }}>
            {person.name}
          </div>
          <div style={{ fontSize: 40, marginTop: 24, color: brand.accent }}>{person.role}</div>
        </div>
        <div style={{ display: "flex", height: 6, background: brand.line }}>
          <div style={{ width: "38%", background: brand.accent }} />
        </div>
      </div>
    ),
    size,
  );
}
