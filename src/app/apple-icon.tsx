import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same node-and-edge mark as icon.svg, rendered to PNG for iOS home screens. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#12110f" }}>
        <div style={{ position: "absolute", left: 53, top: 56, width: 40, height: 10, background: "#86a8cb" }} />
        <div style={{ position: "absolute", left: 85, top: 56, width: 10, height: 72, background: "#86a8cb" }} />
        <div style={{ position: "absolute", left: 85, top: 118, width: 45, height: 10, background: "#86a8cb" }} />
        <div style={{ position: "absolute", left: 31, top: 36, width: 44, height: 42, borderRadius: 10, border: "8px solid #ede8df", background: "#12110f" }} />
        <div style={{ position: "absolute", left: 110, top: 101, width: 44, height: 44, borderRadius: 22, background: "#ff5a36" }} />
      </div>
    ),
    size,
  );
}
