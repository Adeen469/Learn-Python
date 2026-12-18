import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Learn Python — free interactive Python lessons";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0f172a", color: "#f8fafc", fontFamily: "sans-serif" }}>
        <div style={{ fontSize: 92, fontWeight: 800 }}>Learn Python</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#facc15" }}>Free interactive lessons · Offline practice</div>
      </div>
    ),
    { ...size },
  );
}
