import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0a0a0b", color: "#ededea", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ fontSize: 26, color: "#ffb347", letterSpacing: 4, textTransform: "uppercase" }}>{profile.role}</div>
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3, display: "flex", flexDirection: "column" }}>
          <span>{profile.name}</span>
          <span style={{ color: "#9a9a96", fontSize: 40, fontWeight: 400, marginTop: 24, letterSpacing: 0 }}>Intelligent systems that make complex things simple.</span>
        </div>
      </div>
    ),
    size,
  );
}
