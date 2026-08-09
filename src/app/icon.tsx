import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#4a5e51", color: "#f8f3e8", borderRadius: 16, fontFamily: "serif", fontSize: 38, fontWeight: 600 }}>A</div>,
    size,
  );
}
