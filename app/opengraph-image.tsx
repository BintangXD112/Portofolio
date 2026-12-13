import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Bintang Caesar, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 20, padding: 88, width: "100%", height: "100%", backgroundColor: "#111416", color: "#f4f3ee", borderTop: "8px solid #f4c77e" }}>
      <div style={{ display: "flex", color: "#f4c77e", fontSize: 28 }}>{profile.role}</div>
      <div style={{ display: "flex", fontSize: 104, letterSpacing: -6, lineHeight: 1 }}>{profile.name}</div>
      <div style={{ display: "flex", color: "#afb6bb", fontSize: 35, maxWidth: 820 }}>{profile.tagline}</div>
    </div>,
    size,
  );
}
