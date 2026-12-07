import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: brand.ink, color: brand.paper, fontSize: 30, fontWeight: 900, letterSpacing: -2 }}>
        SE
        <span style={{ width: 8, height: 8, borderRadius: 4, background: brand.accent, marginLeft: 2, marginTop: 14 }} />
      </div>
    ),
    size,
  );
}
